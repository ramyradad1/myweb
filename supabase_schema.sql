-- SQL script to set up Supabase schema migrating from Firestore

-- 1. Create articles table
CREATE TABLE IF NOT EXISTS public.articles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    "metaDescription" TEXT,
    content TEXT NOT NULL,
    category TEXT DEFAULT 'Technology',
    tags TEXT[] DEFAULT '{}',
    author TEXT DEFAULT 'Editorial Team',
    "sourceUrl" TEXT,
    "originalUrl" TEXT,
    "sourceName" TEXT,
    "heroImage" TEXT,
    views INTEGER DEFAULT 0,
    status TEXT DEFAULT 'draft',
    blocks JSONB,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    "publishedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create bot_config table (single row configuration)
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

-- 3. Insert default bot_config row if it doesn't exist
INSERT INTO public.bot_config (id)
VALUES ('default')
ON CONFLICT (id) DO NOTHING;

-- 4. Set up Row Level Security (RLS) allowing anonymous read, 
-- Service Role/Admin write. For MVP, we can allow public read/write if needed,
-- or define strict policies. (Leaving open for easier migration initially)
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bot_config ENABLE ROW LEVEL SECURITY;

-- Allow public read access to articles
CREATE POLICY "Public articles are viewable by everyone."
ON public.articles FOR SELECT USING (true);

-- Allow public read access to bot_config
CREATE POLICY "Bot config is viewable by everyone."
ON public.bot_config FOR SELECT USING (true);

-- Allow all operations for authenticated or service role (adjust as needed for strict security)
CREATE POLICY "Allow all operations for now"
ON public.articles FOR ALL USING (true);

CREATE POLICY "Allow all operations for bot_config"
ON public.bot_config FOR ALL USING (true);


-- Dec 5 2026 changes, already applied in the live project (technify-content).
-- The leads table and the helper public._ip() were created earlier from the Supabase SQL editor and are not defined in this file.
-- articles.updatedAt: set when a published article is substantially revised.
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMPTZ;

-- leads.phone and the current submit_lead signature (name, email, service, message, phone, source). Rate limit: 3 per hour per hashed IP.
alter table public.leads add column if not exists phone text;
drop function if exists public.submit_lead(text,text,text,text,text);
create or replace function public.submit_lead(p_name text, p_email text, p_service text, p_message text, p_phone text default null, p_source text default 'services') returns text language plpgsql security definer set search_path to 'public' as $f$
declare h text := public._ip();
begin
  if length(trim(p_name)) < 2 or length(p_name) > 80 then return 'invalid_name'; end if;
  if p_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(p_email) > 200 then return 'invalid_email'; end if;
  if length(trim(p_message)) < 10 or length(p_message) > 4000 then return 'invalid_message'; end if;
  if p_phone is not null and length(p_phone) > 30 then return 'invalid_phone'; end if;
  if (select count(*) from leads where ip_hash = h and created_at > now() - interval '1 hour') >= 3 then return 'rate_limited'; end if;
  insert into leads(name,email,phone,service,message,source,ip_hash) values (trim(p_name), lower(trim(p_email)), nullif(left(coalesce(p_phone,''),30),''), left(coalesce(p_service,''),80), trim(p_message), left(coalesce(p_source,'services'),40), h);
  return 'ok';
end $f$;
