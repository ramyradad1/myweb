import { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import styles from './page.module.css';
import { supabase } from '@/lib/supabase';
import ArticleReactions from '@/components/reactions/ArticleReactions';
import CommentSection from '@/components/comments/CommentSection';
import CopyableArticleBody from '@/components/CopyableArticleBody';
import { marked } from 'marked';
import RelativeTime from '@/components/RelativeTime';
import ArticleCard from '@/components/ArticleCard';
import AuthorBox from '@/components/AuthorBox';
import ViewCounter from '@/components/ViewCounter';
import { articleDates, sameUtcDay } from '@/lib/article-dates';
import { prepareArticleHtml } from '@/lib/article-html';
import { categoryPath } from '@/lib/categories';
import { absoluteUrl, articleOgImageUrl, isRasterImage, ogImage, SITE_ORIGIN } from '@/lib/seo';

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

    if (rows && rows.length > 0) {
      const data = rows[0];
      const pubDate = data.publishedAt ? new Date(data.publishedAt as string) : null;
      const dateStr = pubDate
        ? pubDate.toLocaleString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })
        : 'Recent';
        
      const dates = articleDates(data as Record<string, unknown>);
      const isoStr = dates.published.toISOString();
      const modifiedIso = dates.modified.toISOString();
      const canonicalSlug = (data.slug as string) || slug;
      const ogImageUrl = articleOgImageUrl(canonicalSlug);
      const hero = (typeof data.heroImage === 'string' && data.heroImage.trim())
        ? data.heroImage.trim()
        : (typeof data.imageUrl === 'string' ? data.imageUrl.trim() : '');
      const heroAbsolute = hero ? absoluteUrl(hero) : '';
      const schemaImages = isRasterImage(heroAbsolute) && heroAbsolute !== ogImageUrl
        ? [heroAbsolute, ogImageUrl]
        : [ogImageUrl];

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
            htmlContent += `<figure><img src="${block.url}" alt="${block.alt || ''}" style="max-width:100%;border-radius:8px;margin:1rem 0" />${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}</figure>`;
          } else if (block.type === 'list') {
            htmlContent += `<ul>${(block.items || []).map((item: string) => `<li>${item}</li>`).join('')}</ul>`;
          } else if (block.type === 'blockquote') {
            htmlContent += `<blockquote>${block.content}</blockquote>`;
          }
        }
      }

      const toc: { id: string; text: string }[] = [];
      htmlContent = prepareArticleHtml(htmlContent, data.title || 'Technify article image');
      htmlContent = htmlContent.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (full: string, attrs: string | undefined, inner: string) => {
        if (attrs && /\sid\s*=/.test(attrs)) return full;
        const text = inner.replace(/<[^>]+>/g, '').trim();
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || `s${toc.length + 1}`;
        toc.push({ id, text });
        return `<h2 id="${id}">${inner}</h2>`;
      });

      const faq: { q: string; a: string }[] = [];
      if (typeof data.content === 'string') {
        const m = data.content.match(/##\s+(?:FAQ|Frequently asked questions)[^\n]*\n([\s\S]*?)(?=\n##\s[^#]|$)/i);
        if (m) {
          for (const part of m[1].split(/\n###\s+/).slice(m[1].trim().startsWith('###') ? 0 : 1)) {
            const lines = part.replace(/^###\s+/, '').split('\n');
            const q = lines[0].trim();
            const a = lines.slice(1).join(' ').replace(/[*_`#]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
            if (q && a) faq.push({ q, a });
          }
        }
      }

      const { data: likeCount } = await supabase.rpc('article_like_count', { p_slug: data.slug });
      const readMins = Math.max(1, Math.ceil(htmlContent.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
      // Extract a text-only description for meta tags
      const plainTextContent = htmlContent.replace(/<[^>]+>/g, '').trim();
      const metaDescription = (typeof data.metaDescription === 'string' && data.metaDescription.trim().length > 40) ? data.metaDescription.trim() : plainTextContent.replace(/^Short answer:\s*/i, '').substring(0, 155).trim() + '...';

      return {
        id: data.slug as string,
        title: data.title || 'Untitled',
        category: data.category || 'Technology',
        author: data.author || 'Technify Editorial',
        date: dateStr,
        readTime: `${readMins} min read`,
        imageUrl: data.heroImage || data.imageUrl || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
        content: htmlContent || '<p>Content is being prepared...</p>',
        metaDescription,
        tags: data.tags || [data.category || 'Technology'],
        toc,
        faq,
        isoDate: isoStr,
        modifiedIso,
        showUpdated: !sameUtcDay(dates.published, dates.modified),
        canonicalSlug,
        ogImageUrl,
        schemaImages,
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
      description: 'The requested article could not be found.'
    };
  }

  const canonical = `${SITE_ORIGIN}/articles/${article.canonicalSlug}`;
  const image = ogImage(article.ogImageUrl, article.title);
  return {
    title: article.title,
    description: article.metaDescription,
    authors: [{ name: article.author }],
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
      authors: [article.author],
      tags: article.tags,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.metaDescription,
      images: [image.url],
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

  if (slug !== article.canonicalSlug) {
    permanentRedirect(`/articles/${article.canonicalSlug}`);
  }

  const { data: relRows } = await supabase
    .from('articles')
    .select('id,slug,title,category,heroImage,publishedAt,metaDescription')
    .neq('slug', slug)
    .order('publishedAt', { ascending: false })
    .limit(30);
  const rel = (relRows || []) as any[]; // eslint-disable-line @typescript-eslint/no-explicit-any
  const related = [...rel.filter((r) => r.category === article.category), ...rel.filter((r) => r.category !== article.category)].slice(0, 3);

  // Enhanced JSON-LD Schema (AdSense Ready)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    image: article.schemaImages,
    datePublished: article.isoDate,
    dateModified: article.modifiedIso,
    author: {
      '@type': 'Person', // More accurate than Organization for individuals
      name: article.author,
      ...(article.author === 'Ramy Radad' ? { url: 'https://technify.blog/author/ramy-radad', jobTitle: 'IT System Specialist' } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: 'Technify',
      logo: {
        '@type': 'ImageObject',
        url: 'https://technify.blog/favicon.ico'
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://technify.blog/articles/${slug}`
    },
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
        'item': `${SITE_ORIGIN}${categoryPath(article.category)}`
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': article.title,
        'item': `${SITE_ORIGIN}/articles/${article.canonicalSlug}`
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
            {article.author === 'Ramy Radad' ? (
              <Link href="/author/ramy-radad">Ramy Radad, IT System Specialist</Link>
            ) : (
              <span>{article.author}</span>
            )}
          </div>
          <span>📅 <RelativeTime iso={article.isoDate} /></span>
          {article.showUpdated && (
            <span>Updated <RelativeTime iso={article.modifiedIso} /></span>
          )}
          <span>⏱️ {article.readTime}</span>
          <ViewCounter slug={article.id} />
        </div>
      </header>

      <div className={styles.heroImageContainer}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={article.imageUrl} alt={article.title} className={styles.heroImage} />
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

