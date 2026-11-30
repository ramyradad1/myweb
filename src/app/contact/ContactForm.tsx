'use client';

import { useState } from 'react';
import { sendContact } from '@/app/actions/comments';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const box: React.CSSProperties = {
    width: '100%', padding: '0.8rem 1rem', marginBottom: '1rem', borderRadius: 8,
    border: '1px solid rgba(128,128,128,0.4)', background: 'transparent', color: 'inherit', font: 'inherit',
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await sendContact(name, email, message);
    if (res.ok) {
      setMsg('Thanks, your message was sent.');
      setName(''); setEmail(''); setMessage('');
    } else if (res.status === 'rate_limited') {
      setMsg('Too many messages from your connection. Please try again later.');
    } else {
      setMsg('Please check your name, email and message (at least 10 characters).');
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 560, margin: '2rem auto' }}>
      <input style={box} aria-label="Your name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} />
      <input style={box} type="email" aria-label="Your email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={200} />
      <textarea style={box} rows={6} aria-label="How can we help?" placeholder="How can we help?" value={message} onChange={(e) => setMessage(e.target.value)} required maxLength={4000} />
      <button type="submit" className="btn btn-primary" disabled={busy}>Send message</button>
      {msg && <p style={{ marginTop: '1rem' }}>{msg}</p>}
    </form>
  );
}
