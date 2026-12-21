import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound, permanentRedirect } from 'next/navigation';
import styles from './page.module.css';
import { supabase } from '@/lib/supabase';
import { categoryPath, displayCategory, isHubCategory } from '@/lib/categories';
import { isOptimizableImage } from '@/lib/image';
import {
  absoluteUrl,
  articleOgImage,
  articleTimestamps,
  isPublicArticleStatus,
  metadataAuthors,
  articleAuthor,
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
import ReadingProgress from '@/components/ReadingProgress';
import ShareButtons from '@/components/ShareButtons';

export const revalidate = 300;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const { data } = await supabase
      .from('articles')
      .select('slug')
      .eq('status', 'published')
      .order('publishedAt', { ascending: false })
      .limit(100);

    return (data || [])
      .filter((row): row is { slug: string } => typeof row.slug === 'string' && row.slug.length > 0)
      .map((row) => ({ slug: row.slug }));
  } catch {
    return [];
  }
}

function getInitials(name: string): string {
  const parts = String(name || 'Technify').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'T';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

async function getArticle(slug: string) {
  try {
    let { data: rows } = await supabase
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .limit(1);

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
      if (!isPublicArticleStatus(data.status)) return null;

      const dates = articleTimestamps(data as Record<string, unknown>);
      const pubDate = new Date(dates.published);
      const dateStr = Number.isNaN(pubDate.getTime())
        ? 'Recent'
        : pubDate.toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });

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

      htmlContent = htmlContent.trimStart().replace(
        /^<p>(?:<strong>)?Short answer:?(?:<\/strong>)?([\s\S]*?)<\/p>/i,
        '<div class="shortAnswerBox"><strong>Short answer:</strong>$1</div>'
      );

      const toc: { id: string; text: string }[] = [];
      htmlContent = htmlContent.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m: string, inner: string) => {
        const text = inner.replace(/<[^>]+>/g, '').trim();
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || `s${toc.length + 1}`;
        toc.push({ id, text });
        return `<h2 id="${id}">${inner}</h2>`;
      });

      const faq: { q: string; a: string }[] = [];
      if (Array.isArray(data.faq)) {
        for (const entry of data.faq) {
          if (!entry || typeof entry !== 'object') continue;
          const item = entry as Record<string, unknown>;
          const q = typeof item.q === 'string' ? item.q.trim() : typeof item.question === 'string' ? item.question.trim() : '';
          const a = typeof item.a === 'string' ? item.a.trim() : typeof item.answer === 'string' ? item.answer.trim() : '';
          if (q && a) faq.push({ q, a });
        }
      }

      if (faq.length === 0 && typeof data.content === 'string') {
        // Any heading that names itself an FAQ section: "FAQ", "Q&A", "Common
        // questions", "Questions people ask", "Frequently asked questions". The
        // heading only opens the door; an entry still has to parse as a real
        // question with a real answer, or nothing is emitted.
        const m = data.content.match(/##\s+[^\n]*(?:FAQ|Q&A|questions?)[^\n]*\n([\s\S]*?)(?=\n##\s[^#]|$)/i);
        if (m) {
          const cleanAnswer = (s: string) =>
            s.replace(/[*_`#]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
          const stripQuestion = (s: string) =>
            s.replace(/^###\s+/, '').replace(/[*_`#]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
          for (const part of m[1].split(/\n###\s+/).slice(m[1].trim().startsWith('###') ? 0 : 1)) {
            const lines = part.replace(/^###\s+/, '').split('\n');
            const q = stripQuestion(lines[0]);
            const a = cleanAnswer(lines.slice(1).join(' '));
            if (q && a && q.endsWith('?')) faq.push({ q, a });
          }
          if (faq.length === 0) {
            // A question in the body can arrive as "question?", "**question?**",
            // "- question?" or "1. question?". Strip that wrapper before deciding
            // whether the line is a question, so the bold-style FAQ blocks parse too.
            const unwrapQuestion = (s: string) =>
              s.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, '').replace(/[*_`]/g, '').trim();
            const isQuestionLine = (s: string) => /^[^#\n]+\?\s*$/.test(unwrapQuestion(s));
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
                // Some FAQ blocks put the question and the answer on one line:
                // "**Is my data used to train AI models?** That depends on ...".
                const inline = line.match(/^\*\*([^*]+?\?)\*\*\s*(.+)$/);
                if (inline) {
                  flush();
                  current = { q: inline[1], a: [inline[2]] };
                  continue;
                }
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
              if (lines.length === 0) {
                i += 1;
                continue;
              }
              if (lines.filter((l: string) => isQuestionLine(l)).length > 1) {
                parseLines(lines);
                i += 1;
                continue;
              }
              if (isQuestionLine(lines[0])) {
                if (lines.length > 1) {
                  const a = cleanAnswer(lines.slice(1).join(' '));
                  if (a) faq.push({ q: cleanQuestion(lines[0]), a });
                  i += 1;
                } else if (i + 1 < blocks.length && !isQuestionLine(blocks[i + 1])) {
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
            if (faq.length === 0) {
              parseLines(m[1].split('\n'));
            }
          }
        }
      }

      const { data: likeCount } = await supabase.rpc('article_like_count', { p_slug: data.slug });
      const plainTextContent = htmlContent.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const wordCount = plainTextContent ? plainTextContent.split(/\s+/).length : 0;
      const readMins = Math.max(1, Math.ceil(wordCount / 200));
      const metaDescription =
        typeof data.metaDescription === 'string' && data.metaDescription.trim().length > 40
          ? data.metaDescription.trim()
          : plainTextContent.replace(/^Short answer:\s*/i, '').substring(0, 155).trim() + '...';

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
        tags: Array.isArray(data.tags) && data.tags.length > 0 ? data.tags : [displayCategory(data.category)],
        toc,
        faq,
        isoDate: dates.published,
        modifiedIso: dates.modified,
        wordCount,
        reaction_like: Number(likeCount) || 0,
      };
    }
  } catch (error) {
    console.error('Failed to fetch article server-side:', error);
  }

  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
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
      authors: [articleAuthor(article.author).name],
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

  const { data: relRows } = await supabase
    .from('articles')
    .select('id,slug,title,category,tags,heroImage,publishedAt,metaDescription,status')
    .eq('status', 'published')
    .neq('slug', slug)
    .order('publishedAt', { ascending: false })
    .limit(100);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rel = ((relRows || []) as any[]).filter((r) => r.slug && r.title && isPublicArticleStatus(r.status));
  const STOPWORDS = new Set(['what', 'when', 'which', 'should', 'with', 'your', 'guide', 'free', 'best']);
  const titleWords = (value: string) =>
    new Set(
      value
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length > 3 && !STOPWORDS.has(w))
    );
  const articleWords = titleWords(article.title);
  const articleTags = new Set(
    (article.tags || []).map((tag: string) => String(tag).trim().toLowerCase()).filter(Boolean)
  );
  const scored = rel.map((r) => {
    const rTags = new Set(
      (Array.isArray(r.tags) ? r.tags : []).map((tag: string) => String(tag).trim().toLowerCase()).filter(Boolean)
    );
    const sharedTags = [...articleTags].filter((tag) => rTags.has(tag)).length;
    const sharedWords = [...articleWords].filter((w) => titleWords(r.title).has(w)).length;
    const score = (displayCategory(r.category) === article.category ? 4 : 0) + 3 * sharedTags + Math.min(3, sharedWords);
    return { ...r, score };
  });
  const related = scored
    .sort(
      (a, b) =>
        b.score - a.score ||
        String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')) ||
        String(a.slug).localeCompare(String(b.slug))
    )
    .slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    image: schemaImages,
    datePublished: article.isoDate,
    dateModified: article.modifiedIso,
    author: articleAuthor(article.author),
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
    inLanguage: 'en-US',
  };

  const breadcrumbsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: article.category, item: `${SITE_URL}${categoryPath(article.category)}` },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonical },
    ],
  };

  // The FAQ entity joins the page graph only when the article really has a FAQ
  // section, and its text is the text that renders on the page - questions from
  // the body, answers stripped of markup. Nothing is invented: with no FAQ in
  // the body there is no FAQPage at all.
  const faqEntity =
    article.faq.length > 0
      ? {
          '@type': 'FAQPage',
          mainEntity: article.faq.map((f: { q: string; a: string }) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null;

  const graphJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [jsonLd, breadcrumbsJsonLd, ...(faqEntity ? [faqEntity] : [])],
  };

  const renderNow = Date.now();
  const canOptimizeHero = isOptimizableImage(article.imageUrl);

  return (
    <>
      <ReadingProgress />
      <article className={styles.pageWrap}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graphJsonLd) }} />

        <div className={styles.layoutGrid}>
          <div className={styles.mainColumn}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href={categoryPath(article.category)}>{article.category}</Link>
              <span aria-hidden="true">/</span>
              <span className={styles.breadcrumbCurrent}>{article.title}</span>
            </nav>

            <header className={styles.articleHeader}>
              <Link href={categoryPath(article.category)} className={styles.categoryBadge}>
                {article.category}
              </Link>
              <h1 className={styles.title}>{article.title}</h1>

              <div className={styles.metaInfo}>
                <div className={styles.authorInfo}>
                  {article.author !== 'Technify Team' && (
                    <span className={styles.authorAvatar} aria-hidden="true">
                      {getInitials(article.author)}
                    </span>
                  )}
                  <span>{article.author}</span>
                </div>
                <span>
                  Published <RelativeTime iso={article.isoDate} initialNow={renderNow} />
                </span>
                {article.modifiedIso !== article.isoDate && (
                  <span>
                    Updated <RelativeTime iso={article.modifiedIso} initialNow={renderNow} />
                  </span>
                )}
                <span>{article.readTime}</span>
                <ViewCounter slug={article.id} />
              </div>
            </header>

            <figure className={styles.heroFigure}>
              <div className={styles.heroImageContainer}>
                {canOptimizeHero ? (
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    priority
                    sizes="(max-width: 960px) 100vw, 760px"
                    className={styles.heroImage}
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    width={1200}
                    height={675}
                    fetchPriority="high"
                    className={styles.heroImage}
                  />
                )}
              </div>
              {article.heroCredit && <figcaption className={styles.heroCredit}>{article.heroCredit}</figcaption>}
            </figure>

            {article.toc.length >= 3 && (
              <details className={styles.mobileToc}>
                <summary className={styles.mobileTocSummary}>In this guide ({article.toc.length} sections)</summary>
                <ol className={styles.mobileTocList}>
                  {article.toc.map((t: { id: string; text: string }) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`}>{t.text}</a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <div className={styles.articleBody}>
              <CopyableArticleBody content={article.content} />
            </div>

            <ServiceCta slug={article.id} />

            <div className={styles.tagsContainer}>
              <span className={styles.tagLabel}>Tags:</span>
              {article.tags.map((tag: string) => {
                const href = isHubCategory(tag)
                  ? categoryPath(tag)
                  : `/search?q=${encodeURIComponent(tag)}`;
                return (
                  <Link key={tag} href={href} className={styles.tag}>
                    {tag}
                  </Link>
                );
              })}
            </div>

            <AuthorBox authorName={article.author} />

            <ArticleReactions articleId={article.id} initialCount={article.reaction_like} />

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
                      imageUrl={r.heroImage || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80'}
                      category={displayCategory(r.category)}
                      date={r.publishedAt || ''}
                      readTime="5 min read"
                    />
                  ))}
                </div>
              </section>
            )}

            <CommentSection articleId={article.id} />
          </div>

          <aside className={styles.sidebar} aria-label="Guide navigation and tools">
            <div className={styles.sidebarSticky}>
              {article.toc.length >= 3 && (
                <nav className={styles.sidebarToc} aria-label="Table of contents">
                  <div className={styles.sidebarHeading}>On this page</div>
                  <ol className={styles.sidebarTocList}>
                    {article.toc.map((t: { id: string; text: string }) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`}>{t.text}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className={styles.sidebarCard}>
                <div className={styles.sidebarHeading}>Share this guide</div>
                <ShareButtons url={canonical} title={article.title} />
              </div>

              <div className={styles.sidebarCard}>
                <div className={styles.sidebarHeading}>Need IT support?</div>
                <p className={styles.sidebarCtaText}>
                  Remote troubleshooting for Windows errors, backups, and malware cleanup.
                </p>
                <Link href="/services" className={styles.sidebarCtaBtn}>
                  Explore IT services →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
