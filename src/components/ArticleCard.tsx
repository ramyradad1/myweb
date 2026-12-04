/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import styles from './ArticleCard.module.css';
import RelativeTime from './RelativeTime';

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
}

export default function ArticleCard({
  title,
  excerpt,
  imageUrl,
  category,
  date,
  readTime,
  slug,
  priority = false
}: ArticleCardProps) {
  return (
    <Link href={`/articles/${slug}`} className={styles.card} aria-label={title}>
      <div className={styles.imageWrap}>
        <img src={imageUrl} alt={title} className={styles.image} decoding="async" {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })} />
        <span className={styles.category}>{category}</span>
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span><RelativeTime iso={date} /></span>
          {readTime ? <span>⏱️ {readTime}</span> : null}
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.excerpt}>{excerpt}</p>
        <span className={styles.readMore}>Read More</span>
      </div>
    </Link>
  );
}
