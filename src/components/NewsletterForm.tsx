'use client';

import { useState } from 'react';
import { subscribeNewsletter } from '@/app/actions/comments';
import styles from './Footer.module.css';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await subscribeNewsletter(email);
    if (res.ok) {
      setMsg('You are on the list.');
      setEmail('');
    } else if (res.status === 'rate_limited') {
      setMsg('Too many attempts. Try again later.');
    } else {
      setMsg('Please enter a valid email address.');
    }
    setBusy(false);
  };

  return (
    <>
      <form className={styles.newsletterForm} onSubmit={submit}>
        <input
          type="email"
          aria-label="Your email address"
          placeholder="Your email address"
          className={styles.emailInput}
          dir="ltr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          maxLength={200}
        />
        <button type="submit" className={styles.subscribeBtn} disabled={busy}>Subscribe</button>
      </form>
      {msg && <p style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>{msg}</p>}
    </>
  );
}
