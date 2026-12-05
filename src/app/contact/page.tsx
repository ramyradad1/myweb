import { Metadata } from 'next';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Send a question, correction or suggestion to the Technify team.',
  alternates: { canonical: 'https://technify.blog/contact' },
};

export default function ContactPage() {
  return (
    <div className="container" style={{ padding: '6rem 1.5rem' }}>
      <h1 style={{ textAlign: 'center' }}>Contact Technify</h1>
      <p style={{ textAlign: 'center', maxWidth: 640, margin: '1rem auto' }}>
        Found a mistake in a guide, have a topic you want covered, or want to report a problem with the site?
        Send us a message. We read everything and fix factual errors quickly.
      </p>
      <p style={{ textAlign: 'center', maxWidth: 640, margin: '1rem auto' }}>
        Prefer email? Write to <a href="mailto:ramyradad10@gmail.com">ramyradad10@gmail.com</a>. We aim to reply within a few business days.
      </p>
      <ContactForm />
    </div>
  );
}
