import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ThankYouPage() {
  usePageMeta('Thank you | Kwintel', 'Thanks for contacting Kwintel. We reply within one business day.');
  return (
    <section className="kw-page-hero">
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '180px 24px 140px', textAlign: 'center' }}>
        <div className="kw-in" style={{ width: 72, height: 72, margin: '0 auto 28px', borderRadius: '50%', background: 'rgba(201,166,107,.15)', border: '1px solid rgba(201,166,107,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#C9A66B" strokeWidth="2.4" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
        </div>
        <h1 className="kw-in" style={{ margin: 0, fontSize: 52, lineHeight: 1.08, fontWeight: 800, letterSpacing: '-0.02em' }}>
          Thank you. <span className="kw-serif">We’ve got your message.</span>
        </h1>
        <p className="kw-in" style={{ margin: '22px auto 0', fontSize: 18, color: '#C3CCDA', maxWidth: 560 }}>
          A member of our team will reply within one business day. If it’s urgent, email us at{' '}
          <a href="mailto:kwintelbusiness@gmail.com" style={{ color: '#E6D3AE' }}>kwintelbusiness@gmail.com</a>.
        </p>
        <div className="kw-in" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginTop: 36 }}>
          <Link to="/" className="kw-btn kw-pri" style={{ textDecoration: 'none', background: '#C9A66B', color: '#0A1830', padding: '15px 26px', borderRadius: 8, fontWeight: 700 }}>Back to home</Link>
          <Link to="/solutions" className="kw-btn kw-ghost" style={{ textDecoration: 'none', border: '1.5px solid rgba(255,255,255,.35)', color: '#FFFFFF', padding: '13.5px 24px', borderRadius: 8, fontWeight: 600 }}>Explore solutions</Link>
        </div>
      </div>
    </section>
  );
}
