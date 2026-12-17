import { Link } from 'react-router-dom';
import { CERT_COUNT, CLOUDS, TEAM } from '../data/expertise';

/** Home page summary card. The full detail lives on /expertise. */

const num: React.CSSProperties = { margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 44, lineHeight: 1.1, letterSpacing: '-0.02em' };

const PREVIEW = ['Sales Cloud', 'Service Cloud', 'Agentforce', 'Data Cloud', 'MuleSoft'];

export default function StatsSection() {
  const stats = [
    { n: String(TEAM[0].n), label: 'Salesforce developers', sub: 'Certified, Apex and LWC' },
    { n: String(TEAM[1].n), label: 'Full stack developers', sub: 'MERN · Java · Python' },
    { n: String(CLOUDS.length), label: 'Salesforce clouds', sub: 'Sales to Agentforce' },
    { n: String(CERT_COUNT), label: 'Salesforce certifications', sub: 'Held across the team' },
  ];

  return (
    <section style={{ position: 'relative', zIndex: 2, padding: '0 24px', background: 'linear-gradient(#0F2341 64px, #FFFFFF 64px)' }}>
      <div className="kw-box kw-stats" style={{ maxWidth: 1192, margin: '0 auto', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 2px rgba(15,35,65,.06), 0 24px 48px -16px rgba(15,35,65,.22)' }}>
        <div style={{ padding: '32px 8px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px 0' }}>
          {stats.map((s, i) => (
            <div key={s.label} className="kw-reveal kw-stat" style={{ padding: '8px 28px', borderLeft: i ? '1px solid #E3E5EA' : undefined }}>
              <p style={num}>{s.n}</p>
              <p style={{ margin: '6px 0 0', fontWeight: 700 }}>{s.label}</p>
              <p style={{ margin: 0, fontSize: 14, color: '#4A5568' }}>{s.sub}</p>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid #E3E5EA', background: '#FAF9F6', padding: '16px 36px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: 13 }}>
            {PREVIEW.map(c => (
              <span key={c} style={{ background: '#FFFFFF', border: '1px solid #E3E5EA', borderRadius: 999, padding: '4px 12px', color: '#0F2341', fontWeight: 500 }}>{c}</span>
            ))}
            <span style={{ color: '#4A5568' }}>+{CLOUDS.length - PREVIEW.length} more</span>
          </div>
          <Link to="/expertise" className="kw-arrow" style={{ fontWeight: 700, color: '#8A6A35', fontSize: 15 }}>
            See all clouds and certifications
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
