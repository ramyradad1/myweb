'use client';

import { useEffect, useState } from 'react';
import { submitLead } from '@/app/actions/comments';

const SERVICES = [
  { value: 'm365-entra', label: 'Microsoft 365 & Entra ID administration' },
  { value: 'email-auth', label: 'Email authentication - SPF, DKIM, DMARC' },
  { value: 'security-checkup', label: 'Security checkup' },
  { value: 'backup', label: 'Backup setup - 3-2-1 plan' },
  { value: 'windows-support', label: 'Windows support' },
  { value: 'other', label: 'Something else' },
];

export default function LeadForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('email-auth');
  const [message, setMessage] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  // Preselect the service when arriving from a guide CTA
  // (/services?service=email-auth#quote). Runs client-side so no
  // Suspense boundary is needed.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('service');
    // Scheduled after mount: a synchronous setState in the effect body
    // triggers a cascading render (react-hooks/set-state-in-effect).
    if (wanted && SERVICES.some((s) => s.value === wanted)) {
      queueMicrotask(() => setService(wanted));
    }
  }, []);

  const box: React.CSSProperties = {
    width: '100%', padding: '0.8rem 1rem', marginBottom: '1rem', borderRadius: 8,
    border: '1px solid rgba(128,128,128,0.4)', background: 'transparent', color: 'inherit', font: 'inherit',
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await submitLead({ name, email, phone, service, message });
    if (res.ok) {
      setMsg('Thanks - your request was sent. Ramy replies with what it takes, how long, and a quote before any work starts.');
      setName(''); setEmail(''); setPhone(''); setMessage('');
    } else if (res.status === 'rate_limited') {
      setMsg('Too many requests from your connection. Please try again later.');
    } else {
      setMsg('Please check your details - your name, a valid email, and a message of at least 10 characters.');
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 640, margin: '2rem auto 0' }}>
      <input style={box} aria-label="Your name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} />
      <input style={box} type="email" aria-label="Your email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={200} />
      <input style={box} type="tel" aria-label="Phone or WhatsApp (optional)" placeholder="Phone or WhatsApp (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} />
      <select style={box} aria-label="What do you need help with?" value={service} onChange={(e) => setService(e.target.value)}>
        {SERVICES.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
      <textarea style={box} rows={5} aria-label="Describe the problem" placeholder="Describe the problem in a sentence or two - what is not working, and how many people / PCs are affected?" value={message} onChange={(e) => setMessage(e.target.value)} required maxLength={4000} />
      <button type="submit" className="btn btn-primary" disabled={busy}>Request a quote</button>
      {msg && <p style={{ marginTop: '1rem' }}>{msg}</p>}
    </form>
  );
}
