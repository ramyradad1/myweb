-- Technify Blog Supabase Schema (with strict RLS and rate-limited RPCs)

CREATE SCHEMA IF NOT EXISTS private;

CREATE OR REPLACE FUNCTION private.client_ip_hash() RETURNS text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT md5(
    coalesce(
      current_setting('request.headers', true)::jsonb->>'x-forwarded-for',
      current_setting('request.headers', true)::jsonb->>'x-real-ip',
      'unknown'
    ) || ':technify-salt-v1'
  );
$$;

REVOKE ALL ON SCHEMA private FROM PUBLIC, anon, authenticated;

CREATE TABLE IF NOT EXISTS public.articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  "metaDescription" TEXT,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Software Guides',
  tags TEXT[] NOT NULL DEFAULT '{}',
  author TEXT NOT NULL DEFAULT 'Ramy Radad',
  "sourceUrl" TEXT,
  "originalUrl" TEXT,
  "sourceName" TEXT,
  "heroImage" TEXT,
  "heroCredit" TEXT,
  views INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published',
  blocks JSONB,
  faq JSONB DEFAULT '[]'::jsonb,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "publishedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_articles_status_published ON public.articles (status, "publishedAt" DESC);
CREATE INDEX IF NOT EXISTS idx_articles_category_published ON public.articles (category, "publishedAt" DESC);
CREATE INDEX IF NOT EXISTS idx_articles_views_published ON public.articles (views DESC) WHERE status = 'published';
CREATE INDEX IF NOT EXISTS idx_articles_fts ON public.articles USING gin (
  to_tsvector('english', coalesce(title, '') || ' ' || coalesce("metaDescription", '') || ' ' || coalesce(content, ''))
);

CREATE TABLE IF NOT EXISTS public.bot_config (
  id TEXT PRIMARY KEY DEFAULT 'default',
  "aiModel" TEXT DEFAULT 'gemini-2.5-flash',
  "editorialTone" TEXT DEFAULT 'Professional',
  "editorialDepth" INTEGER DEFAULT 85,
  "autoTranslate" BOOLEAN DEFAULT true,
  verticals TEXT[] DEFAULT '{"techcrunch.com", "theverge.com", "wired.com", "mashable.com"}',
  "dailyTarget" INTEGER DEFAULT 5,
  "scheduleFormat" TEXT DEFAULT 'Drip Publishing - Better for SEO consistency',
  "isActive" BOOLEAN DEFAULT false
);

INSERT INTO public.bot_config (id) VALUES ('default') ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.comments (
  id BIGSERIAL PRIMARY KEY,
  article_slug TEXT NOT NULL,
  parent_id BIGINT REFERENCES public.comments(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  body TEXT NOT NULL,
  likes INTEGER NOT NULL DEFAULT 0,
  dislikes INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'approved',
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comments_slug_created ON public.comments (article_slug, created_at ASC);

CREATE TABLE IF NOT EXISTS public.article_likes (
  slug TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (slug, ip_hash)
);

CREATE TABLE IF NOT EXISTS public.article_views (
  slug TEXT NOT NULL,
  vid TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (slug, vid)
);

CREATE TABLE IF NOT EXISTS public.comment_votes (
  comment_id BIGINT NOT NULL REFERENCES public.comments(id) ON DELETE CASCADE,
  ip_hash TEXT NOT NULL,
  value SMALLINT NOT NULL CHECK (value IN (-1, 1)),
  PRIMARY KEY (comment_id, ip_hash)
);

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.leads (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service TEXT,
  message TEXT NOT NULL,
  source TEXT DEFAULT 'services',
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bot_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comment_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.articles, public.comments TO anon, authenticated;
REVOKE ALL ON public.bot_config, public.article_likes, public.article_views, public.comment_votes, public.newsletter_subscribers, public.contact_messages, public.leads FROM anon, authenticated;

DROP POLICY IF EXISTS "Public published articles are readable" ON public.articles;
CREATE POLICY "Public published articles are readable"
  ON public.articles FOR SELECT
  TO anon, authenticated
  USING (status = 'published');

DROP POLICY IF EXISTS "Approved comments are readable" ON public.comments;
CREATE POLICY "Approved comments are readable"
  ON public.comments FOR SELECT
  TO anon, authenticated
  USING (status = 'approved');

CREATE OR REPLACE FUNCTION public.article_like_count(p_slug text) RETURNS integer
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = 'public' AS $$
  SELECT count(*)::integer FROM public.article_likes WHERE slug = left(coalesce(p_slug, ''), 200);
$$;

CREATE OR REPLACE FUNCTION public.like_article(p_slug text) RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = 'public' AS $$
DECLARE
  h text := private.client_ip_hash();
  s text := left(trim(coalesce(p_slug, '')), 200);
  deleted_count integer;
BEGIN
  IF s = '' THEN RETURN 0; END IF;
  DELETE FROM public.article_likes WHERE slug = s AND ip_hash = h;
  GET DIAGNOSTICS deleted_count = ROW_COUNT;
  IF deleted_count = 0 THEN
    INSERT INTO public.article_likes(slug, ip_hash) VALUES (s, h) ON CONFLICT DO NOTHING;
  END IF;
  RETURN (SELECT count(*)::integer FROM public.article_likes WHERE slug = s);
END $$;

CREATE OR REPLACE FUNCTION public.track_article_view(p_slug text, p_vid text) RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = 'public' AS $$
DECLARE
  s text := left(trim(coalesce(p_slug, '')), 200);
  v text := left(trim(coalesce(p_vid, '')), 80);
  inserted_rows integer;
  current_views integer;
BEGIN
  IF s = '' OR v = '' THEN RETURN 0; END IF;
  INSERT INTO public.article_views(slug, vid) VALUES (s, v) ON CONFLICT DO NOTHING;
  GET DIAGNOSTICS inserted_rows = ROW_COUNT;
  IF inserted_rows > 0 THEN
    UPDATE public.articles SET views = coalesce(views, 0) + 1 WHERE slug = s RETURNING views INTO current_views;
  ELSE
    SELECT views INTO current_views FROM public.articles WHERE slug = s;
  END IF;
  RETURN coalesce(current_views, 0);
END $$;

CREATE OR REPLACE FUNCTION public.get_article_views(p_slug text) RETURNS integer
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = 'public' AS $$
  SELECT coalesce((SELECT views FROM public.articles WHERE slug = left(coalesce(p_slug, ''), 200)), 0);
$$;

CREATE OR REPLACE FUNCTION public.submit_comment(p_slug text, p_name text, p_body text, p_parent bigint DEFAULT null) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = 'public' AS $$
DECLARE
  h text := private.client_ip_hash();
  s text := left(trim(coalesce(p_slug, '')), 200);
  n text := trim(coalesce(p_name, ''));
  b text := trim(coalesce(p_body, ''));
BEGIN
  IF s = '' THEN RETURN 'invalid_slug'; END IF;
  IF length(n) < 2 OR length(n) > 80 THEN RETURN 'invalid_name'; END IF;
  IF length(b) < 2 OR length(b) > 2000 THEN RETURN 'invalid_body'; END IF;
  IF (SELECT count(*) FROM public.comments WHERE ip_hash = h AND created_at > now() - interval '1 hour') >= 5 THEN
    RETURN 'rate_limited';
  END IF;
  INSERT INTO public.comments(article_slug, parent_id, name, body, status, ip_hash)
  VALUES (s, p_parent, n, b, 'approved', h);
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.vote_comment(p_id bigint, p_value integer) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = 'public' AS $$
DECLARE
  h text := private.client_ip_hash();
  l_count integer;
  d_count integer;
BEGIN
  IF p_value NOT IN (-1, 1) THEN
    RETURN jsonb_build_object('error', 'invalid_vote');
  END IF;
  INSERT INTO public.comment_votes(comment_id, ip_hash, value)
  VALUES (p_id, h, p_value::smallint)
  ON CONFLICT (comment_id, ip_hash) DO UPDATE SET value = EXCLUDED.value;

  SELECT
    count(*) FILTER (WHERE value = 1)::integer,
    count(*) FILTER (WHERE value = -1)::integer
  INTO l_count, d_count
  FROM public.comment_votes WHERE comment_id = p_id;

  UPDATE public.comments SET likes = coalesce(l_count, 0), dislikes = coalesce(d_count, 0) WHERE id = p_id;
  RETURN jsonb_build_object('likes', coalesce(l_count, 0), 'dislikes', coalesce(d_count, 0));
END $$;

CREATE OR REPLACE FUNCTION public.subscribe_newsletter(p_email text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = 'public' AS $$
DECLARE
  h text := private.client_ip_hash();
  e text := lower(trim(coalesce(p_email, '')));
BEGIN
  IF e !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(e) > 200 THEN RETURN 'invalid_email'; END IF;
  IF (SELECT count(*) FROM public.newsletter_subscribers WHERE ip_hash = h AND created_at > now() - interval '1 hour') >= 5 THEN
    RETURN 'rate_limited';
  END IF;
  INSERT INTO public.newsletter_subscribers(email, ip_hash) VALUES (e, h) ON CONFLICT (email) DO NOTHING;
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.submit_contact(p_name text, p_email text, p_message text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = 'public' AS $$
DECLARE
  h text := private.client_ip_hash();
  n text := trim(coalesce(p_name, ''));
  e text := lower(trim(coalesce(p_email, '')));
  m text := trim(coalesce(p_message, ''));
BEGIN
  IF length(n) < 2 OR length(n) > 80 THEN RETURN 'invalid_name'; END IF;
  IF e !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(e) > 200 THEN RETURN 'invalid_email'; END IF;
  IF length(m) < 10 OR length(m) > 4000 THEN RETURN 'invalid_message'; END IF;
  IF (SELECT count(*) FROM public.contact_messages WHERE ip_hash = h AND created_at > now() - interval '1 hour') >= 3 THEN
    RETURN 'rate_limited';
  END IF;
  INSERT INTO public.contact_messages(name, email, message, ip_hash) VALUES (n, e, m, h);
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.submit_lead(
  p_name text,
  p_email text,
  p_service text,
  p_message text,
  p_phone text DEFAULT null,
  p_source text DEFAULT 'services'
) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = 'public' AS $$
DECLARE
  h text := private.client_ip_hash();
  n text := trim(coalesce(p_name, ''));
  e text := lower(trim(coalesce(p_email, '')));
  m text := trim(coalesce(p_message, ''));
BEGIN
  IF length(n) < 2 OR length(n) > 80 THEN RETURN 'invalid_name'; END IF;
  IF e !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(e) > 200 THEN RETURN 'invalid_email'; END IF;
  IF length(m) < 10 OR length(m) > 4000 THEN RETURN 'invalid_message'; END IF;
  IF p_phone IS NOT NULL AND length(p_phone) > 30 THEN RETURN 'invalid_phone'; END IF;
  IF (SELECT count(*) FROM public.leads WHERE ip_hash = h AND created_at > now() - interval '1 hour') >= 3 THEN
    RETURN 'rate_limited';
  END IF;
  INSERT INTO public.leads(name, email, phone, service, message, source, ip_hash)
  VALUES (n, e, nullif(left(coalesce(p_phone, ''), 30), ''), left(coalesce(p_service, ''), 80), m, left(coalesce(p_source, 'services'), 40), h);
  RETURN 'ok';
END $$;

GRANT EXECUTE ON FUNCTION
  public.article_like_count(text),
  public.like_article(text),
  public.track_article_view(text, text),
  public.get_article_views(text),
  public.submit_comment(text, text, text, bigint),
  public.vote_comment(bigint, integer),
  public.subscribe_newsletter(text),
  public.submit_contact(text, text, text),
  public.submit_lead(text, text, text, text, text, text)
TO anon, authenticated;

CREATE INDEX IF NOT EXISTS idx_comments_parent_id ON public.comments (parent_id);
