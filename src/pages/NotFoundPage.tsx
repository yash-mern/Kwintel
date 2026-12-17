import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta('Page not found | Kwintel', 'The page you were looking for could not be found.');
  return (
    <section className="kw-page-hero">
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '180px 24px 140px', textAlign: 'center' }}>
        <p className="kw-in" style={{ margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 120, lineHeight: 1, color: '#C9A66B' }}>404</p>
        <h1 className="kw-in" style={{ margin: '16px 0 0', fontSize: 44, lineHeight: 1.1, fontWeight: 800, letterSpacing: '-0.02em' }}>
          This page is <span className="kw-serif">missing its keystone.</span>
        </h1>
        <p className="kw-in" style={{ margin: '18px auto 0', fontSize: 18, color: '#C3CCDA', maxWidth: 520 }}>
          The page you were looking for doesn’t exist or has moved.
        </p>
        <Link to="/" className="kw-btn kw-pri kw-in" style={{ display: 'inline-block', marginTop: 32, textDecoration: 'none', background: '#C9A66B', color: '#0A1830', padding: '15px 26px', borderRadius: 8, fontWeight: 700 }}>Back to home</Link>
      </div>
    </section>
  );
}
