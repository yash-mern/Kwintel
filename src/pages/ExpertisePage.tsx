import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { CERT_COUNT, CERT_GROUPS, CLOUDS, TEAM } from '../data/expertise';

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

const Shield = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#0F2341" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg>
);

const wrap: React.CSSProperties = { maxWidth: 1240, margin: '0 auto', padding: '104px 24px' };
const eye: React.CSSProperties = { margin: '0 0 16px', fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', color: '#8A6A35' };
const h2: React.CSSProperties = { margin: 0, fontSize: 40, lineHeight: 1.12, fontWeight: 800, letterSpacing: '-0.02em', maxWidth: 760 };
const lead: React.CSSProperties = { margin: '16px 0 0', fontSize: 18, color: '#4A5568', maxWidth: 680 };

export default function ExpertisePage() {
  usePageMeta(
    'Our Expertise: Salesforce Clouds and Certifications | Kwintel',
    `Kwintel's team covers ${CLOUDS.length} Salesforce clouds and holds ${CERT_COUNT} Salesforce certifications, from Platform Developer to Agentforce and Data Cloud, alongside full stack MERN, Java and Python engineers.`,
  );

  return (
    <>
      {/* Hero */}
      <section id="top" style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#0F2341', backgroundImage: 'radial-gradient(circle at 85% 10%, rgba(201,166,107,.18), transparent 45%), linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)', backgroundSize: '100% 100%, 64px 64px, 64px 64px', animation: 'kw-grid 14s linear infinite', color: '#FFFFFF', marginTop: -71 }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '160px 24px 96px' }}>
          <p className="kw-in" style={{ margin: '0 0 28px', fontSize: 14, color: '#9FAABD' }}>
            <Link to="/" className="kw-link" style={{ color: '#9FAABD' }}>Home</Link>{'  /  '}<span style={{ color: '#FFFFFF' }}>Expertise</span>
          </p>
          <p className="kw-in kw-eye" style={{ margin: '0 0 18px', fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', color: '#C9A66B', animationDelay: '.05s' }}>OUR EXPERTISE</p>
          <h1 className="kw-in" style={{ margin: 0, fontSize: 60, lineHeight: 1.06, fontWeight: 800, letterSpacing: '-0.02em', maxWidth: 900, animationDelay: '.1s' }}>
            Certified people. <span className="kw-serif">Proven platforms.</span>
          </h1>
          <p className="kw-in" style={{ margin: '24px 0 0', fontSize: 19, color: '#C3CCDA', maxWidth: 680, animationDelay: '.2s' }}>
            The team, Salesforce clouds and certifications behind every Kwintel project.
          </p>
          <div className="kw-in" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 48px', marginTop: 44, animationDelay: '.3s' }}>
            {[
              [TEAM[0].n, 'Salesforce developers'],
              [TEAM[1].n, 'Full stack developers'],
              [CLOUDS.length, 'Salesforce clouds'],
              [CERT_COUNT, 'Certifications'],
            ].map(([n, l]) => (
              <div key={l} style={{ borderLeft: '2px solid #C9A66B', paddingLeft: 16 }}>
                <p style={{ margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 36, lineHeight: 1.1 }}>{n}</p>
                <p style={{ margin: 0, fontSize: 14, color: '#B7C0CF' }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" style={{ background: '#FFFFFF' }}>
        <div style={wrap}>
          <p className="kw-eye kw-reveal" style={eye}>OUR TEAM</p>
          <h2 className="kw-reveal" style={h2}>Engineers who know the platform and the code.</h2>
          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {TEAM.map(t => (
              <div key={t.label} className="kw-reveal kw-box kw-card" style={{ borderRadius: 16, padding: 36, display: 'flex', gap: 28, alignItems: 'center' }}>
                <p style={{ margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 72, lineHeight: 1, color: '#0F2341', letterSpacing: '-0.03em' }}>{t.n}</p>
                <div>
                  <p style={{ margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 20 }}>{t.label}</p>
                  <p style={{ margin: '6px 0 0', color: '#4A5568' }}>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clouds */}
      <section id="clouds" className="kw-dots" style={{ background: '#F6F5F1' }}>
        <div style={wrap}>
          <p className="kw-eye kw-reveal" style={eye}>SALESFORCE CLOUDS AND SERVICES</p>
          <h2 className="kw-reveal" style={h2}>{CLOUDS.length} clouds, one accountable team.</h2>
          <p className="kw-reveal" style={lead}>We implement, customize, integrate and support each of these, so your clouds work together rather than side by side.</p>
          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {CLOUDS.map(c => (
              <div key={c.name} className="kw-reveal kw-box kw-card" style={{ borderRadius: 12, padding: '22px 24px' }}>
                <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 17 }}>
                  <span style={{ width: 8, height: 8, background: '#C9A66B', transform: 'rotate(45deg)', flex: 'none' }} />{c.name}
                </p>
                <p style={{ margin: '8px 0 0', fontSize: 15, color: '#4A5568' }}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" style={{ background: '#FFFFFF' }}>
        <div style={wrap}>
          <p className="kw-eye kw-reveal" style={eye}>CERTIFICATIONS</p>
          <h2 className="kw-reveal" style={h2}>{CERT_COUNT} Salesforce certifications held across our team.</h2>
          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {CERT_GROUPS.map(g => (
              <div key={g.title} className="kw-reveal kw-box" style={{ borderRadius: 16, padding: 32 }}>
                <p style={{ margin: '0 0 18px', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#8A6A35', textTransform: 'uppercase' }}>{g.title}</p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {g.certs.map(c => (
                    <li key={c} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                      <span style={{ width: 40, height: 40, borderRadius: 10, background: '#F3ECDF', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Shield /></span>
                      <span>
                        <span style={{ display: 'block', fontSize: 12, color: '#4A5568' }}>Salesforce Certified</span>
                        <span style={{ display: 'block', fontWeight: 700, lineHeight: 1.3 }}>{c}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '0 24px 112px', background: '#FFFFFF' }}>
        <div className="kw-reveal" style={{ maxWidth: 1192, margin: '0 auto', borderRadius: 20, backgroundColor: '#0F2341', backgroundImage: 'radial-gradient(circle at 90% 0%, rgba(201,166,107,.28), transparent 50%)', color: '#FFFFFF', padding: '64px 56px', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ flex: '999 1 480px', minWidth: 0 }}>
            <h2 style={{ margin: 0, fontSize: 40, lineHeight: 1.12, fontWeight: 800, letterSpacing: '-0.02em' }}>Need the right people for your Salesforce org?</h2>
            <p style={{ margin: '14px 0 0', color: '#C3CCDA', maxWidth: 560 }}>Tell us which clouds you use or plan to use. We’ll match you with certified engineers in a free consultation.</p>
          </div>
          <Link to="/contact" className="kw-btn kw-pri" style={{ textDecoration: 'none', background: '#C9A66B', color: '#0A1830', padding: '17px 30px', borderRadius: 8, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 10 }}>Talk to our team<Arrow /></Link>
        </div>
      </section>
    </>
  );
}
