/* eslint-disable @next/next/no-img-element */
import Image from 'next/image';
import Link from 'next/link';
import styles from './ArticleCard.module.css';
import RelativeTime from './RelativeTime';
import { isOptimizableImage } from '@/lib/image';

interface ArticleCardProps {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
  priority?: boolean;
  compact?: boolean;
}

export default function ArticleCard({
  title,
  excerpt,
  imageUrl,
  category,
  date,
  readTime,
  slug,
  priority = false,
  compact = false,
}: ArticleCardProps) {
  const safeSrc = imageUrl || '/opengraph-image';
  const optimizable = isOptimizableImage(safeSrc);

  return (
    <Link
      href={`/articles/${slug}`}
      className={`${styles.card} ${compact ? styles.cardCompact : ''}`}
      aria-label={title}
    >
      <div className={styles.imageWrap}>
        {optimizable ? (
          <Image
            src={safeSrc}
            alt={title}
            width={640}
            height={360}
            sizes={compact ? '(max-width: 768px) 100vw, 180px' : '(max-width: 768px) 100vw, 380px'}
            className={styles.image}
            priority={priority}
          />
        ) : (
          <img
            src={safeSrc}
            alt={title}
            width={640}
            height={360}
            className={styles.image}
            decoding="async"
            {...(priority ? { fetchPriority: 'high' as const, loading: 'eager' as const } : { loading: 'lazy' as const })}
          />
        )}
        {!compact && <span className={styles.category}>{category}</span>}
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          {compact ? <span className={styles.inlineCategory}>{category}</span> : null}
          <span><RelativeTime iso={date} /></span>
          {readTime ? <span>{readTime}</span> : null}
        </div>
        <h3 className={styles.title}>{title}</h3>
        {!compact && <p className={styles.excerpt}>{excerpt}</p>}
        <span className={styles.readMore}>
          Read guide <span className={styles.arrow} aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
