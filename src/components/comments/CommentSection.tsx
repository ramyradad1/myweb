'use client';

import { useState, useEffect, useCallback } from 'react';
import CommentForm from './CommentForm';
import CommentItem, { CommentType } from './CommentItem';
import { getComments, addComment } from '@/app/actions/comments';
import styles from './comments.module.css';

export default function CommentSection({ articleId }: { articleId: string }) {
  const [comments, setComments] = useState<CommentType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    const res = await getComments(articleId);
    if (res.success) setComments(res.comments as unknown as CommentType[]);
    setIsLoading(false);
  }, [articleId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmit = async (name: string, content: string) => {
    setNotice('');
    const res = await addComment({ article_id: articleId, author_name: name, content });
    if (res.success) {
      if (res.status === 'pending') setNotice('Thanks. Comments that contain links are checked before they appear.');
      await load();
      return true;
    }
    if (res.status === 'rate_limited') setNotice('You are posting too fast. Please wait a few minutes.');
    else if (res.status === 'duplicate') setNotice('You already posted that comment.');
    return false;
  };

  return (
    <div className={styles.sectionContainer}>
      <h3 className={styles.sectionTitle}>Discussion</h3>
      <div className={styles.topFormContainer}>
        <CommentForm onSubmit={handleSubmit} placeholder="Share a tip or ask a question..." />
        {notice && <p style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>{notice}</p>}
      </div>
      <div className={styles.commentsList}>
        {isLoading ? (
          <p className={styles.loadingText}>Loading comments...</p>
        ) : comments.length > 0 ? (
          comments.map((c) => <CommentItem key={c.id} comment={c} />)
        ) : (
          <p className={styles.emptyText}>No comments yet.</p>
        )}
      </div>
    </div>
  );
}
