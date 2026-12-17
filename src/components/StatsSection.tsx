import { Link } from 'react-router-dom';
import { CERT_COUNT, CLOUDS, TEAM, TECH_COUNT } from '../data/expertise';

/** Home page summary card: full stack and Salesforce side by side. The full detail lives on /expertise. */

const num: React.CSSProperties = { margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 40, lineHeight: 1.1, letterSpacing: '-0.02em' };
const tag: React.CSSProperties = { background: '#FFFFFF', border: '1px solid #E3E5EA', borderRadius: 999, padding: '3px 11px', color: '#0F2341', fontWeight: 500 };
const groupLabel: React.CSSProperties = { fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: '#8A6A35' };

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function StatsSection() {
  const stats = [
    { n: String(TEAM[1].n), label: 'Full stack developers', sub: 'MERN · Java · Python' },
    { n: String(TECH_COUNT), label: 'Technologies', sub: 'Frontend to cloud' },
    { n: String(TEAM[0].n), label: 'Salesforce developers', sub: 'Certified, Apex and LWC' },
    { n: String(CLOUDS.length), label: 'Salesforce clouds', sub: 'Sales to Agentforce' },
    { n: String(CERT_COUNT), label: 'Certifications', sub: 'Salesforce certified' },
  ];

  return (
    <section style={{ position: 'relative', zIndex: 2, padding: '0 24px', background: 'linear-gradient(#0F2341 64px, #FFFFFF 64px)' }}>
      <div className="kw-box kw-stats" style={{ maxWidth: 1192, margin: '0 auto', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 2px rgba(15,35,65,.06), 0 24px 48px -16px rgba(15,35,65,.22)' }}>
        <div style={{ padding: '30px 8px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px 0' }}>
          {stats.map((s, i) => (
            <div key={s.label} className="kw-reveal kw-stat" style={{ padding: '8px 26px', borderLeft: i ? '1px solid #E3E5EA' : undefined }}>
              <p style={num}>{s.n}</p>
              <p style={{ margin: '6px 0 0', fontWeight: 700 }}>{s.label}</p>
              <p style={{ margin: 0, fontSize: 14, color: '#4A5568' }}>{s.sub}</p>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid #E3E5EA', background: '#FAF9F6', padding: '16px 34px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 28px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 28px', fontSize: 13 }}>
            <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
              <span style={groupLabel}>FULL STACK</span>
              {['React', 'Node.js', 'Java', 'Python'].map(t => <span key={t} style={tag}>{t}</span>)}
            </span>
            <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
              <span style={groupLabel}>SALESFORCE</span>
              {['Sales Cloud', 'Agentforce', 'Data Cloud', 'MuleSoft'].map(t => <span key={t} style={tag}>{t}</span>)}
            </span>
          </div>
          <Link to="/expertise" className="kw-arrow" style={{ fontWeight: 700, color: '#8A6A35', fontSize: 15 }}>
            See our full expertise<ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
