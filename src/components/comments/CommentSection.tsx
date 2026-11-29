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
    if (res.success) {
      const all = res.comments as unknown as CommentType[];
      const map = new Map<number, CommentType>();
      all.forEach((c) => map.set(c.id, { ...c, replies: [] }));
      const roots: CommentType[] = [];
      all.forEach((c) => {
        const node = map.get(c.id)!;
        const parent = c.parent_id ? map.get(c.parent_id) : undefined;
        if (parent) parent.replies!.push(node);
        else roots.push(node);
      });
      setComments(roots);
    }
    setIsLoading(false);
  }, [articleId]);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async (name: string, content: string, parentId?: number) => {
    setNotice('');
    const res = await addComment({ article_id: articleId, author_name: name, content, parent_id: parentId ?? null });
    if (res.success) {
      if (res.status === 'pending') setNotice('Thanks. Comments that contain links are checked before they appear.');
      await load();
      return true;
    }
    if (res.status === 'rate_limited') setNotice('You are posting too fast. Please wait a few minutes.');
    else if (res.status === 'duplicate') setNotice('You already posted that comment.');
    else setNotice('Could not post the comment. Check the name and text and try again.');
    return false;
  };

  return (
    <div className={styles.sectionContainer}>
      <h3 className={styles.sectionTitle}>Discussion</h3>
      <div className={styles.topFormContainer}>
        <CommentForm onSubmit={(n, c) => submit(n, c)} placeholder="Share a tip or ask a question..." />
        {notice && <p style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>{notice}</p>}
      </div>
      <div className={styles.commentsList}>
        {isLoading ? (
          <p className={styles.loadingText}>Loading comments...</p>
        ) : comments.length > 0 ? (
          comments.map((c) => (
            <CommentItem key={c.id} comment={c} onReplySubmit={(pid, n, t) => submit(n, t, pid)} />
          ))
        ) : (
          <p className={styles.emptyText}>No comments yet.</p>
        )}
      </div>
    </div>
  );
}
