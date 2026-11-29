'use client';

import { useState, useEffect } from 'react';
import { likeArticle } from '@/app/actions/comments';
import styles from './reactions.module.css';

export default function ArticleReactions({ articleId, initialCount }: { articleId: string; initialCount: number }) {
  const [count, setCount] = useState(initialCount);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setLiked(localStorage.getItem(`article_like_${articleId}`) === '1');
  }, [articleId]);

  const handle = async () => {
    if (liked || busy) return;
    setBusy(true);
    const res = await likeArticle(articleId);
    if (res.success) {
      setCount(res.count);
      setLiked(true);
      localStorage.setItem(`article_like_${articleId}`, '1');
    }
    setBusy(false);
  };

  return (
    <div className={styles.reactionContainer}>
      <h3 className={styles.reactionTitle}>Was this article helpful?</h3>
      <div className={styles.reactionButtons}>
        <button
          onClick={handle}
          className={`${styles.reactBtn} ${liked ? styles.activeReact : ''}`}
          disabled={liked || busy}
          aria-label="Like this article"
        >
          <span className={styles.emoji}>👍</span>
          <span className={styles.count}>{count}</span>
        </button>
      </div>
    </div>
  );
}
