import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Props = { variant: 'compact' | 'full' };

const SERVICES = ['Full stack development', 'Salesforce services', 'Cloud, QA or support', 'A dedicated team', 'Something else'];
const BUDGETS = ['Not sure yet', 'Under ₹2 lakh', '₹2 – 10 lakh', 'Above ₹10 lakh'];

const label: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14, fontWeight: 600 };

/**
 * Contact form handled by Netlify Forms. Each submission appears in the Netlify dashboard
 * and is emailed to the address set in Netlify's form notifications (kwintelbusiness@gmail.com).
 */
export default function ContactForm({ variant }: Props) {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const full = variant === 'full';
  const field: React.CSSProperties = { font: 'inherit', fontWeight: 400, padding: full ? 13 : 12, border: '1px solid #C9CED8', borderRadius: full ? 8 : 6, background: '#FFFFFF', color: '#0F2341' };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('bot-field')) return;
    setStatus('sending');
    try {
      const body = new URLSearchParams();
      data.forEach((v, k) => body.append(k, String(v)));
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      navigate('/thank-you');
    } catch {
      setStatus('error');
    }
  }

  const sending = status === 'sending';
  const formStyle: React.CSSProperties = full
    ? { flex: '999 1 560px', minWidth: 0, background: '#FFFFFF', border: '1px solid #E3E5EA', borderRadius: 16, padding: 40, boxSizing: 'border-box', boxShadow: '0 1px 2px rgba(15,35,65,.06), 0 24px 48px -16px rgba(15,35,65,.16)', display: 'flex', flexDirection: 'column', gap: 18 }
    : { flex: '1 1 420px', minWidth: 0, background: '#FFFFFF', color: '#0F2341', borderRadius: 12, padding: 36, boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(0,0,0,.3)', display: 'flex', flexDirection: 'column', gap: 16 };

  return (
    <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} className="kw-reveal kw-form" style={formStyle} aria-label="Contact form">
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="source" value={full ? 'Contact page' : 'Home page'} />
      <input type="hidden" name="subject" value="New enquiry from the Kwintel website" />
      <p className="kw-hp"><label>Leave this empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>

      {full ? (
        <>
          <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Tell us about your project</h2>
          <p style={{ margin: '-8px 0 6px', color: '#4A5568' }}>We reply within one business day. Your details stay confidential.</p>
        </>
      ) : (
        <p style={{ margin: '0 0 4px', fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 22 }}>Start the conversation</p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${full ? 200 : 160}px, 1fr))`, gap: full ? 16 : 14 }}>
        <label style={label}>{full ? 'Full name' : 'Name'}<input name="name" type="text" required autoComplete="name" style={field} /></label>
        <label style={label}>Company<input name="company" type="text" autoComplete="organization" style={field} /></label>
        {full && <label style={label}>Work email<input name="email" type="email" required autoComplete="email" style={field} /></label>}
        {full && <label style={label}>Phone <span style={{ fontWeight: 400, color: '#4A5568' }}>(optional)</span><input name="phone" type="tel" autoComplete="tel" style={field} /></label>}
      </div>
      {!full && <label style={label}>Work email<input name="email" type="email" required autoComplete="email" style={field} /></label>}

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(200px, 1fr))`, gap: 16 }}>
        <label style={label}>I need help with
          <select name="service" style={field} defaultValue={SERVICES[0]}>{SERVICES.map(s => <option key={s}>{s}</option>)}</select>
        </label>
        {full && (
          <label style={label}>Budget
            <select name="budget" style={field} defaultValue={BUDGETS[0]}>{BUDGETS.map(b => <option key={b}>{b}</option>)}</select>
          </label>
        )}
      </div>

      <label style={label}>Project details<textarea name="details" rows={full ? 5 : 4} required style={{ ...field, resize: 'vertical' }} /></label>

      {full && (
        <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: '#4A5568' }}>
          <input type="checkbox" name="nda" value="Yes" style={{ marginTop: 4 }} />Please send us an NDA before we share details.
        </label>
      )}

      <button type="submit" disabled={sending} className={full ? 'kw-btn kw-pri' : 'kw-btn'}
        style={{ font: 'inherit', fontWeight: 700, background: full ? '#C9A66B' : '#0F2341', color: full ? '#0A1830' : '#FFFFFF', border: 0, borderRadius: 8, padding: full ? 16 : 15, cursor: sending ? 'wait' : 'pointer', opacity: sending ? 0.75 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        {sending ? 'Sending…' : 'Send enquiry'}
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </button>

      {status === 'error' ? (
        <p role="alert" style={{ margin: 0, fontSize: 14, color: '#B42318', textAlign: 'center' }}>
          Sorry, your message didn’t send. Please email us at <a href="mailto:kwintelbusiness@gmail.com" style={{ color: '#B42318' }}>kwintelbusiness@gmail.com</a>.
        </p>
      ) : !full && (
        <p style={{ margin: 0, fontSize: 13, color: '#4A5568', textAlign: 'center' }}>We reply within one business day. Your details stay confidential.</p>
      )}
    </form>
  );
}
