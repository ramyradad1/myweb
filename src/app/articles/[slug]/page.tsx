import { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import styles from './page.module.css';
import { supabase } from '@/lib/supabase';
import { loadRepoFallbackArticle } from '@/lib/repo-fallback';
import { SEO_OVERRIDES } from '@/lib/seo-override';
import { categoryPath, displayCategory } from '@/lib/categories';
import {
  absoluteUrl,
  articleOgImage,
  articleTimestamps,
  isPublicArticleStatus,
  isRamyRadad,
  metadataAuthors,
  personAuthor,
  PUBLISHER_LOGO,
  SITE_URL,
} from '@/lib/seo';
import ArticleReactions from '@/components/reactions/ArticleReactions';
import CommentSection from '@/components/comments/CommentSection';
import CopyableArticleBody from '@/components/CopyableArticleBody';
import { marked } from 'marked';
import RelativeTime from '@/components/RelativeTime';
import ArticleCard from '@/components/ArticleCard';
import ServiceCta from '@/components/ServiceCta';
import AuthorBox from '@/components/AuthorBox';
import ViewCounter from '@/components/ViewCounter';

// Define the expected params for Next.js App Router
type Props = {
  params: Promise<{ slug: string }>;
};



// Fetch article data (Server-side)
async function getArticle(slug: string) {
  try {
    // Try fetching by slug
    let { data: rows } = await supabase
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .limit(1);

    // If no match by slug, try fetching by id (UUID)
    if (!rows || rows.length === 0) {
      if (/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(slug)) {
        const { data: byId } = await supabase
          .from('articles')
          .select('*')
          .eq('id', slug)
          .limit(1);
        rows = byId;
      }
    }

    // Temporary repo fallback (13 Dec 2026): Supabase first, repo file only
    // when the slug is absent there. Remove with src/lib/repo-fallback.ts.
    if (!rows || rows.length === 0) {
      const fallback = await loadRepoFallbackArticle(slug);
      if (fallback) rows = [fallback];
    }

    if (rows && rows.length > 0) {
      const data = rows[0];
      // Temporary SEO override (13 Dec 2026): remove with src/lib/seo-override.ts.
      const seoOverride = SEO_OVERRIDES[slug];
      if (seoOverride) {
        data.title = seoOverride.title;
        data.metaDescription = seoOverride.metaDescription;
        if (seoOverride.updatedAt) data.updatedAt = seoOverride.updatedAt;
        if (seoOverride.contentReplacements && typeof data.content === 'string') {
          for (const [from, to] of seoOverride.contentReplacements) {
            data.content = data.content.split(from).join(to);
          }
        }
      }
      if (!isPublicArticleStatus(data.status)) return null;
      const dates = articleTimestamps(data as Record<string, unknown>);
      const pubDate = new Date(dates.published);
      const dateStr = Number.isNaN(pubDate.getTime())
        ? 'Recent'
        : pubDate.toLocaleString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });

      let htmlContent = '';
      if (data.content && typeof data.content === 'string' && data.content.trim().length > 0) {
        htmlContent = await marked.parse(data.content, { gfm: true, breaks: true });
      } else if (data.blocks && Array.isArray(data.blocks)) {
        for (const block of data.blocks) {
          if (block.type === 'heading') {
            htmlContent += `<h2>${block.content}</h2>`;
          } else if (block.type === 'paragraph') {
            htmlContent += `<p>${block.content}</p>`;
          } else if (block.type === 'image') {
            const alt = String(block.alt || data.title || 'Article image').replace(/"/g, '&quot;');
            htmlContent += `<figure><img src="${block.url}" alt="${alt}" style="max-width:100%;border-radius:8px;margin:1rem 0" />${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}</figure>`;
          } else if (block.type === 'list') {
            htmlContent += `<ul>${(block.items || []).map((item: string) => `<li>${item}</li>`).join('')}</ul>`;
          } else if (block.type === 'blockquote') {
            htmlContent += `<blockquote>${block.content}</blockquote>`;
          }
        }
      }

      const toc: { id: string; text: string }[] = [];
      htmlContent = htmlContent.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m: string, inner: string) => {
        const text = inner.replace(/<[^>]+>/g, '').trim();
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || `s${toc.length + 1}`;
        toc.push({ id, text });
        return `<h2 id="${id}">${inner}</h2>`;
      });

      const faq: { q: string; a: string }[] = [];
      if (typeof data.content === 'string') {
        const m = data.content.match(/##\s+(?:FAQ|Frequently asked questions)[^\n]*\n([\s\S]*?)(?=\n##\s[^#]|$)/i);
        if (m) {
          const cleanAnswer = (s: string) =>
            s.replace(/[*_`#]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
          // Format A: '###' questions (newer articles, WRITER-RULES R13).
          for (const part of m[1].split(/\n###\s+/).slice(m[1].trim().startsWith('###') ? 0 : 1)) {
            const lines = part.replace(/^###\s+/, '').split('\n');
            const q = lines[0].trim();
            const a = cleanAnswer(lines.slice(1).join(' '));
            if (q && a) faq.push({ q, a });
          }
          // Format B: plain-line questions (old articles, e.g. top-5-free-vpn-plans-compared-2026).
          // Format B1: a single-line block ending in '?' followed by an answer block.
          // Format B2 (live format on the VPN article): one paragraph per item,
          // "Question?<br>Answer" — i.e. a block whose first line ends in '?' and
          // whose remaining lines are the answer (marked renders the single
          // newline as <br>). PR #6 only handled B1, so it returned 0 for this
          // article even though the FAQ section is visibly there.
          // Format B3: no blank lines at all — Q/A lines alternate in one block.
          if (faq.length === 0) {
            const isQuestionLine = (s: string) => /^[^#\n]+\?\s*$/.test(s);
            const cleanQuestion = (s: string) =>
              s.replace(/^###\s+/, '').replace(/[*_`#]/g, '').replace(/\s+/g, ' ').trim();
            const parseLines = (lines: string[]) => {
              let current: { q: string; a: string[] } | null = null;
              const flush = () => {
                if (current) {
                  const a = cleanAnswer(current.a.join(' '));
                  if (a) faq.push({ q: cleanQuestion(current.q), a });
                }
                current = null;
              };
              for (const raw of lines) {
                const line = raw.trim();
                if (!line) continue;
                if (isQuestionLine(line)) {
                  flush();
                  current = { q: line, a: [] };
                } else if (current) {
                  current.a.push(line);
                }
              }
              flush();
            };
            const blocks = m[1].split(/\n\s*\n/).map((b: string) => b.trim()).filter(Boolean);
            let i = 0;
            while (i < blocks.length) {
              const lines = blocks[i].split('\n').map((s: string) => s.trim()).filter(Boolean);
              if (lines.length === 0) { i += 1; continue; }
              // B2/B3: a block containing more than one question line is a
              // run of alternating Q/A lines — parse it line by line.
              if (lines.filter((l: string) => isQuestionLine(l)).length > 1) {
                parseLines(lines);
                i += 1;
                continue;
              }
              if (isQuestionLine(lines[0])) {
                if (lines.length > 1) {
                  // B2: "Question?" on the first line, answer on the rest.
                  const a = cleanAnswer(lines.slice(1).join(' '));
                  if (a) faq.push({ q: cleanQuestion(lines[0]), a });
                  i += 1;
                } else if (i + 1 < blocks.length && !isQuestionLine(blocks[i + 1])) {
                  // B1: single-line question block followed by an answer block.
                  const a = cleanAnswer(blocks[i + 1]);
                  if (a) faq.push({ q: cleanQuestion(lines[0]), a });
                  i += 2;
                } else {
                  i += 1;
                }
              } else {
                i += 1;
              }
            }
            // B3 fallback: the whole FAQ body as one run of Q/A lines.
            if (faq.length === 0) {
              parseLines(m[1].split('\n'));
            }
          }
        }
      }

      if (seoOverride?.faq) {
        faq.length = 0;
        faq.push(...seoOverride.faq);
      }
      const { data: likeCount } = await supabase.rpc('article_like_count', { p_slug: data.slug });
      const readMins = Math.max(1, Math.ceil(htmlContent.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
      // Extract a text-only description for meta tags
      const plainTextContent = htmlContent.replace(/<[^>]+>/g, '').trim();
      const metaDescription = (typeof data.metaDescription === 'string' && data.metaDescription.trim().length > 40) ? data.metaDescription.trim() : plainTextContent.replace(/^Short answer:\s*/i, '').substring(0, 155).trim() + '...';

      return {
        id: data.slug as string,
        title: data.title || 'Untitled',
        category: displayCategory(data.category),
        author: data.author || 'Technify Editorial',
        date: dateStr,
        readTime: `${readMins} min read`,
        imageUrl: data.heroImage || data.imageUrl || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
        heroCredit: typeof data.heroCredit === 'string' ? data.heroCredit : '',
        content: htmlContent || '<p>Content is being prepared...</p>',
        metaDescription,
        tags: data.tags || [displayCategory(data.category)],
        toc,
        faq,
        isoDate: dates.published,
        modifiedIso: dates.modified,
        wordCount: plainTextContent.split(/\s+/).length,
        reaction_like: Number(likeCount) || 0
      };
    }
  } catch (error) {
    console.error('Failed to fetch article server-side:', error);
  }
  

  return null;
}

// Generate Dynamic Metadata for SEO
export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  
  if (!article) {
    return {
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
      robots: { index: false, follow: false },
    };
  }

  if (article.id !== slug) permanentRedirect(`/articles/${article.id}`);

  const canonical = `${SITE_URL}/articles/${article.id}`;
  const ogImage = articleOgImage(article.id, article.modifiedIso, article.title);

  return {
    title: article.title,
    description: article.metaDescription,
    authors: metadataAuthors(article.author),
    category: article.category,
    keywords: [...article.tags, article.category, 'Technify'],
    alternates: {
      canonical,
    },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      url: canonical,
      siteName: 'Technify',
      locale: 'en_US',
      type: 'article',
      publishedTime: article.isoDate,
      modifiedTime: article.modifiedIso,
      authors: [personAuthor(article.author).name],
      tags: article.tags,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.metaDescription,
      images: [ogImage.url],
    },
  };
}

// Server Component
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  if (article.id !== slug) permanentRedirect(`/articles/${article.id}`);

  const canonical = `${SITE_URL}/articles/${article.id}`;
  const heroImage = absoluteUrl(article.imageUrl);
  const ogImage = articleOgImage(article.id, article.modifiedIso, article.title);
  const schemaImages = heroImage === ogImage.url ? [heroImage] : [heroImage, ogImage.url];

  // Related guides: scored by topic closeness, not just recency. The old
  // code took the 30 newest articles and showed the first 3 in the same
  // category, so a VPN guide could link to the newest Security article
  // instead of the other VPN guides, and the oldest articles could never
  // appear at all (pool was capped at 30). Bodies live in Supabase, so
  // in-body links are not edited here; this section is the repo-level
  // internal linking, and every link is a real slug from this query.
  const { data: relRows } = await supabase
    .from('articles')
    .select('id,slug,title,category,tags,heroImage,publishedAt,metaDescription,status')
    .neq('slug', slug)
    .order('publishedAt', { ascending: false })
    .limit(100);
  const rel = ((relRows || []) as any[]).filter((r) => // eslint-disable-line @typescript-eslint/no-explicit-any
    r.slug && r.title && isPublicArticleStatus(r.status),
  );
  const STOPWORDS = new Set(['what', 'when', 'which', 'should', 'with', 'your', 'guide', 'free', 'best']);
  const titleWords = (value: string) =>
    new Set(
      value
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length > 3 && !STOPWORDS.has(w)),
    );
  const articleWords = titleWords(article.title);
  const articleTags = new Set(
    (article.tags || []).map((tag: string) => String(tag).trim().toLowerCase()).filter(Boolean),
  );
  const scored = rel.map((r) => {
    const rTags = new Set(
      (Array.isArray(r.tags) ? r.tags : []).map((tag: string) => String(tag).trim().toLowerCase()).filter(Boolean),
    );
    const sharedTags = [...articleTags].filter((tag) => rTags.has(tag)).length;
    const sharedWords = [...articleWords].filter((w) => titleWords(r.title).has(w)).length;
    const score =
      (r.category === article.category ? 4 : 0) +
      3 * sharedTags +
      Math.min(3, sharedWords);
    return { ...r, score };
  });
  const related = scored
    .sort((a, b) => b.score - a.score || String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')) || String(a.slug).localeCompare(String(b.slug)))
    .slice(0, 3);

  // Enhanced JSON-LD Schema (AdSense Ready)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    image: schemaImages,
    datePublished: article.isoDate,
    dateModified: article.modifiedIso,
    author: personAuthor(article.author),
    publisher: {
      '@type': 'Organization',
      name: 'Technify',
      url: SITE_URL,
      logo: PUBLISHER_LOGO,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    url: canonical,
    articleSection: article.category,
    keywords: article.tags.join(', '),
    wordCount: article.wordCount,
    inLanguage: 'en-US'
  };

  const breadcrumbsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://technify.blog'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': article.category,
        'item': `${SITE_URL}${categoryPath(article.category)}`
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': article.title,
        'item': canonical
      }
    ]
  };

  const faqJsonLd = article.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faq.map((f: { q: string; a: string }) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  // One clock for the header: both RelativeTime uses render their
  // final " · X ago" text in the SSR HTML, so the meta row never grows.
  const renderNow = Date.now();

  return (
    <article className={styles.articleContainer}>
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      
      <header className={styles.articleHeader}>
        <Link href={categoryPath(article.category)} className={styles.categoryBadge}>{article.category}</Link>
        <h1 className={styles.title}>{article.title}</h1>
        
        <div className={styles.metaInfo}>
          <div className={styles.authorInfo}>
            <div className={styles.authorAvatar}></div>
            {isRamyRadad(article.author) ? (
              <Link href="/author/ramy-radad">Ramy Radad, IT System Specialist</Link>
            ) : (
              <span>{article.author}</span>
            )}
          </div>
          <span>📅 <RelativeTime iso={article.isoDate} initialNow={renderNow} /></span>
          {article.modifiedIso !== article.isoDate && (
            <span>Updated <RelativeTime iso={article.modifiedIso} initialNow={renderNow} /></span>
          )}
          <span>⏱️ {article.readTime}</span>
          <ViewCounter slug={article.id} />
        </div>
      </header>

      <div className={styles.heroImageContainer}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={article.imageUrl} alt={article.title} className={styles.heroImage} />
        {article.heroCredit && (
          <p style={{ fontSize: '0.8rem', opacity: 0.75, marginTop: '0.4rem' }}>{article.heroCredit}</p>
        )}
      </div>

      {article.toc.length >= 3 && (
        <nav className={styles.toc} aria-label="Table of contents">
          <strong>In this guide</strong>
          <ol>
            {article.toc.map((t: { id: string; text: string }) => (
              <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>
            ))}
          </ol>
        </nav>
      )}

      <CopyableArticleBody content={article.content} />

      <ServiceCta slug={article.id} />

      <div className={styles.tagsContainer}>
        <span className={styles.tagLabel}>Tags:</span>
        {article.tags.map((tag: string) => (
          <Link 
            key={tag} 
            href={categoryPath(tag)} 
            className={styles.tag}
          >
            {tag}
          </Link>
        ))}
      </div>

      <AuthorBox authorName={article.author} />

      <ArticleReactions 
        articleId={article.id} 
        initialCount={article.reaction_like}
      />

      {related.length > 0 && (
        <section className={styles.related}>
          <h2>Keep reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <ArticleCard
                key={r.slug}
                id={r.id}
                slug={r.slug}
                title={r.title}
                excerpt={r.metaDescription || ''}
                imageUrl={r.heroImage || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&q=80'}
                category={r.category}
                date={r.publishedAt || ''}
                readTime=""
              />
            ))}
          </div>
        </section>
      )}

      <CommentSection articleId={article.id} />
    </article>
  );
}
