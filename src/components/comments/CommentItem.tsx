'use client';

import { useState } from 'react';
import { voteComment } from '@/app/actions/comments';
import styles from './comments.module.css';

export interface CommentType {
  id: string | number;
  author_name: string;
  content: string;
  likes: number;
  dislikes: number;
  created_at: string;
}

export default function CommentItem({ comment }: { comment: CommentType }) {
  const [likes, setLikes] = useState(comment.likes);
  const [dislikes, setDislikes] = useState(comment.dislikes);
  const [busy, setBusy] = useState(false);

  const vote = async (value: 1 | -1) => {
    if (busy) return;
    setBusy(true);
    const res = await voteComment(comment.id, value);
    if (res.success) {
      setLikes(res.likes);
      setDislikes(res.dislikes);
    }
    setBusy(false);
  };

  const formattedDate = new Date(comment.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className={styles.commentItem}>
      <div className={styles.commentAvatar}>{comment.author_name.charAt(0).toUpperCase()}</div>
      <div className={styles.commentBody}>
        <div className={styles.commentHeader}>
          <span className={styles.authorName}>{comment.author_name}</span>
          <span className={styles.commentDate}>{formattedDate}</span>
        </div>
        <p className={styles.commentContent}>{comment.content}</p>
        <div className={styles.commentActions}>
          <button onClick={() => vote(1)} className={styles.actionBtn} disabled={busy} aria-label="Like comment">
            <span className={styles.icon}>👍</span> {likes}
          </button>
          <button onClick={() => vote(-1)} className={styles.actionBtn} disabled={busy} aria-label="Dislike comment">
            <span className={styles.icon}>👎</span> {dislikes}
          </button>
        </div>
      </div>
    </div>
  );
}
