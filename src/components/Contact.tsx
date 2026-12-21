import { useState, type ChangeEvent, type FormEvent } from 'react';
import { profile } from '../data';
import Section from './Section';

type Status = 'idle' | 'sending' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initialForm: FormState = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<Status>('idle');
  const [errorDetail, setErrorDetail] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (status !== 'sending') setStatus('idle');
  };

  // Saves the message to Firebase Firestore.
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // Firebase is loaded only when needed, so the page itself stays fast.
      const { saveContactMessage } = await import('../firebase');
      await saveContactMessage(form);
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      console.error('Failed to save contact message:', err);
      setErrorDetail(err instanceof Error ? err.message : String(err));
      setStatus('error');
    }
  };

  const contacts = [
    { icon: '✉️', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: '📞', label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: '📍', label: 'Location', value: profile.location },
  ];

  return (
    <Section id="contact" eyebrow="Let's work together" title="Get In Touch">
      <div className="contact-grid">
        <div className="contact-info">
          <p className="contact-lead">
            I'm looking for Salesforce Developer opportunities. Whether you have a role, a project
            or just want to say hi, my inbox is open.
          </p>
          {contacts.map((c) => {
            const content = (
              <>
                <span className="contact-icon">{c.icon}</span>
                <div>
                  <span className="contact-label">{c.label}</span>
                  <span className="contact-value">{c.value}</span>
                </div>
              </>
            );
            return c.href ? (
              <a key={c.label} href={c.href} className="card contact-item">{content}</a>
            ) : (
              <div key={c.label} className="card contact-item">{content}</div>
            );
          })}
          <div className="contact-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">GitHub</a>
          </div>
        </div>

        <form className="card contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" maxLength={100} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" maxLength={200} required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Tell me about the role or project..." maxLength={2000} required />
          </label>
          <button type="submit" className="btn btn-primary full" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send Message →'}
          </button>
          {status === 'success' && (
            <p className="form-status success" role="status">
              ✅ Thanks! Your message has been received. I'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="form-status error" role="alert">
              ❌ Something went wrong. Please try again or email me at {profile.email}.
              {/* Only shown on your computer (npm run dev), never on the live site */}
              {import.meta.env.DEV && errorDetail && (
                <small className="error-detail">Developer info: {errorDetail}</small>
              )}
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
