import { Link } from 'react-router-dom';
import BookingButton from './BookingButton';
import { CALENDLY_URL } from '../lib/calendly';

const EMAIL = 'kwintelbusiness@gmail.com';

const Tick = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8A6A35" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
);

/** Compact booking card (Home "Let's talk" section). Its button opens the Calendly popup. */
export default function BookingCard() {
  return (
    <div className="kw-reveal" style={{ background: '#FFFFFF', color: '#0F2341', borderRadius: 16, padding: '36px 32px', boxShadow: '0 1px 2px rgba(15,35,65,.06), 0 30px 60px -20px rgba(10,24,48,.35)' }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: '#F3ECDF', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0F2341" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4M9 15l2 2 4-4" /></svg>
        </div>
        <div>
          <p style={{ margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 22, lineHeight: 1.2 }}>Free 30-minute consultation</p>
          <p style={{ margin: '2px 0 0', fontSize: 14, color: '#4A5568' }}>With a senior engineer or Salesforce consultant</p>
        </div>
      </div>

      <ul style={{ listStyle: 'none', margin: '24px 0 28px', padding: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15 }}>
        {['30 minutes on Google Meet', 'Pick a time that suits you, Mon–Fri', 'No obligation, no sales pitch'].map(t => (
          <li key={t} style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Tick />{t}</li>
        ))}
      </ul>

      {CALENDLY_URL ? (
        <BookingButton className="kw-btn kw-pri" style={{ textDecoration: 'none', background: '#C9A66B', color: '#0A1830', padding: 16, borderRadius: 8, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          Pick a time
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </BookingButton>
      ) : (
        <a href={`mailto:${EMAIL}?subject=Free%20consultation`} className="kw-btn" style={{ textDecoration: 'none', background: '#0F2341', color: '#FFFFFF', padding: 16, borderRadius: 8, fontWeight: 700, display: 'flex', justifyContent: 'center' }}>Email us to book a time</a>
      )}

      <p style={{ margin: '14px 0 0', fontSize: 13, color: '#4A5568', textAlign: 'center' }}>
        Prefer email? <a href={`mailto:${EMAIL}`} style={{ color: '#8A6A35', fontWeight: 600 }}>{EMAIL}</a>
      </p>
      <p style={{ margin: '8px 0 0', fontSize: 12, color: '#6B7686', textAlign: 'center' }}>
        By booking, you agree to our <Link to="/privacy" style={{ color: 'inherit' }}>Privacy Policy</Link>.
      </p>
    </div>
  );
}
