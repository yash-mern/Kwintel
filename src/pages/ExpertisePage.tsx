import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import BookingButton from '../components/BookingButton';
import { CERT_COUNT, CERT_GROUPS, CLOUDS, FULLSTACK_SERVICES, STACKS, TEAM, TECH_COUNT, TECH_GROUPS } from '../data/expertise';

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

const Shield = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#0F2341" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg>
);

const Code = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0F2341" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" /></svg>
);

const Cloud = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0F2341" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9.5 4.25 4.25 0 0 0 7 18z" /></svg>
);

// Sections sit below the sticky header when reached through #links.
const wrap: React.CSSProperties = { maxWidth: 1240, margin: '0 auto', padding: '104px 24px' };
const anchor: React.CSSProperties = { scrollMarginTop: 72 };
const eye: React.CSSProperties = { margin: '0 0 16px', fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', color: '#8A6A35' };
const h2: React.CSSProperties = { margin: 0, fontSize: 40, lineHeight: 1.12, fontWeight: 800, letterSpacing: '-0.02em', maxWidth: 760 };
const lead: React.CSSProperties = { margin: '16px 0 0', fontSize: 18, color: '#4A5568', maxWidth: 680 };
const h3: React.CSSProperties = { margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 17 };
const iconBox: React.CSSProperties = { width: 48, height: 48, borderRadius: 12, background: '#F3ECDF', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' };
const diamond: React.CSSProperties = { width: 8, height: 8, background: '#C9A66B', transform: 'rotate(45deg)', flex: 'none' };

export default function ExpertisePage() {
  usePageMeta(
    'Our Expertise: Full Stack Development and Salesforce | Kwintel',
    `Kwintel's full stack engineers work across MERN, Java and Python with ${TECH_COUNT} core technologies, and our Salesforce team covers ${CLOUDS.length} clouds with ${CERT_COUNT} Salesforce certifications.`,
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
          <h1 className="kw-in" style={{ margin: 0, fontSize: 60, lineHeight: 1.06, fontWeight: 800, letterSpacing: '-0.02em', maxWidth: 940, animationDelay: '.1s' }}>
            Full stack engineering and Salesforce, <span className="kw-serif">under one roof.</span>
          </h1>
          <p className="kw-in" style={{ margin: '24px 0 0', fontSize: 19, color: '#C3CCDA', maxWidth: 680, animationDelay: '.2s' }}>
            The people, technologies, Salesforce clouds and certifications behind every Kwintel project.
          </p>

          <div className="kw-in" style={{ marginTop: 44, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, maxWidth: 900, animationDelay: '.3s' }}>
            {[
              { href: '#fullstack', title: 'Full stack development', facts: [[TEAM[1].n, 'developers'], [TECH_COUNT, 'technologies']] },
              { href: '#clouds', title: 'Salesforce', facts: [[TEAM[0].n, 'developers'], [CLOUDS.length, 'clouds'], [CERT_COUNT, 'certifications']] },
            ].map(c => (
              <a key={c.href} href={c.href} className="kw-glass kw-arrow" style={{ borderRadius: 12, padding: '20px 22px', color: '#FFFFFF', display: 'block' }}>
                <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 18 }}>{c.title}<Arrow /></span>
                <span style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 22px', marginTop: 12 }}>
                  {c.facts.map(([n, l]) => (
                    <span key={l} style={{ fontSize: 14, color: '#B7C0CF' }}><strong style={{ color: '#C9A66B', fontSize: 22, fontFamily: 'Manrope, sans-serif', marginRight: 6 }}>{n}</strong>{l}</span>
                  ))}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" style={{ ...anchor, background: '#FFFFFF' }}>
        <div style={wrap}>
          <p className="kw-eye kw-reveal" style={eye}>OUR TEAM</p>
          <h2 className="kw-reveal" style={h2}>Two practices, one accountable team.</h2>
          <p className="kw-reveal" style={lead}>Many projects need both: a Salesforce org connected to a customer portal, an app or an API. Our engineers work side by side, so you don’t have to coordinate two vendors.</p>
          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {[TEAM[1], TEAM[0]].map((t, i) => (
              <div key={t.label} className="kw-reveal kw-box kw-card" style={{ borderRadius: 16, padding: 36, display: 'flex', gap: 28, alignItems: 'center' }}>
                <p style={{ margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 72, lineHeight: 1, color: '#0F2341', letterSpacing: '-0.03em' }}>{t.n}</p>
                <div>
                  <p style={{ margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 20 }}>{t.label}</p>
                  <p style={{ margin: '6px 0 0', color: '#4A5568' }}>{t.text}</p>
                  <a href={i === 0 ? '#fullstack' : '#clouds'} className="kw-arrow" style={{ marginTop: 10, fontSize: 14, fontWeight: 700, color: '#8A6A35' }}>
                    {i === 0 ? 'Full stack expertise' : 'Salesforce expertise'}<Arrow />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full stack: stacks and what we build */}
      <section id="fullstack" className="kw-dots" style={{ ...anchor, background: '#F6F5F1' }}>
        <div style={wrap}>
          <p className="kw-eye kw-reveal" style={eye}>FULL STACK DEVELOPMENT</p>
          <h2 className="kw-reveal" style={h2}>Three engineering stacks, chosen to fit your product.</h2>
          <p className="kw-reveal" style={lead}>We recommend the stack that suits your goals, budget and team, and explain why in the proposal.</p>

          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {STACKS.map(s => (
              <div key={s.name} className="kw-reveal kw-box kw-card" style={{ borderRadius: 16, padding: 32 }}>
                <div style={iconBox}><Code /></div>
                <p style={{ margin: '20px 0 0', fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 24 }}>{s.name}</p>
                <p style={{ margin: '4px 0 0', fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: '#8A6A35' }}>{s.tech}</p>
                <p style={{ margin: '14px 0 0', color: '#4A5568' }}>{s.text}</p>
              </div>
            ))}
          </div>

          <p className="kw-reveal" style={{ ...eye, margin: '72px 0 20px' }}>WHAT WE BUILD</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {FULLSTACK_SERVICES.map(s => (
              <div key={s.name} className="kw-reveal kw-box kw-card" style={{ borderRadius: 12, padding: '22px 24px' }}>
                <p style={{ ...h3, display: 'flex', alignItems: 'center', gap: 10 }}><span style={diamond} />{s.name}</p>
                <p style={{ margin: '8px 0 0', fontSize: 15, color: '#4A5568' }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full stack: technologies */}
      <section id="technologies" style={{ ...anchor, backgroundColor: '#0F2341', backgroundImage: 'radial-gradient(circle at 100% 0%, rgba(201,166,107,.14), transparent 40%)', color: '#FFFFFF' }}>
        <div style={wrap}>
          <p className="kw-eye kw-reveal" style={{ ...eye, color: '#C9A66B' }}>TECHNOLOGIES</p>
          <h2 className="kw-reveal" style={h2}>{TECH_COUNT} technologies our engineers use every day.</h2>
          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
            {TECH_GROUPS.map(g => (
              <div key={g.title} className="kw-reveal kw-glass" style={{ borderRadius: 12, padding: 24 }}>
                <p style={{ margin: '0 0 16px', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#E6D3AE', textTransform: 'uppercase' }}>{g.title}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {g.items.map(t => (
                    <span key={t} style={{ background: 'rgba(255,255,255,.1)', borderRadius: 6, padding: '5px 11px', fontSize: 14 }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Salesforce clouds */}
      <section id="clouds" style={{ ...anchor, background: '#FFFFFF' }}>
        <div style={wrap}>
          <p className="kw-eye kw-reveal" style={eye}>SALESFORCE CLOUDS AND SERVICES</p>
          <h2 className="kw-reveal" style={h2}>{CLOUDS.length} Salesforce clouds, implemented end to end.</h2>
          <p className="kw-reveal" style={lead}>We implement, customize, integrate and support each of these, so your clouds work together rather than side by side.</p>
          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {CLOUDS.map(c => (
              <div key={c.name} className="kw-reveal kw-box kw-card" style={{ borderRadius: 12, padding: '22px 24px' }}>
                <p style={{ ...h3, display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ ...iconBox, width: 32, height: 32, borderRadius: 8 }}><Cloud /></span>{c.name}</p>
                <p style={{ margin: '10px 0 0', fontSize: 15, color: '#4A5568' }}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="kw-dots" style={{ ...anchor, background: '#F6F5F1' }}>
        <div style={wrap}>
          <p className="kw-eye kw-reveal" style={eye}>SALESFORCE CERTIFICATIONS</p>
          <h2 className="kw-reveal" style={h2}>{CERT_COUNT} Salesforce certifications held across our team.</h2>
          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {CERT_GROUPS.map(g => (
              <div key={g.title} className="kw-reveal kw-box" style={{ borderRadius: 16, padding: 32 }}>
                <p style={{ margin: '0 0 18px', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#8A6A35', textTransform: 'uppercase' }}>{g.title}</p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {g.certs.map(c => (
                    <li key={c} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                      <span style={{ ...iconBox, width: 40, height: 40, borderRadius: 10 }}><Shield /></span>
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
      <section style={{ padding: '0 24px 112px', background: '#F6F5F1' }}>
        <div className="kw-reveal" style={{ maxWidth: 1192, margin: '0 auto', borderRadius: 20, backgroundColor: '#0F2341', backgroundImage: 'radial-gradient(circle at 90% 0%, rgba(201,166,107,.28), transparent 50%)', color: '#FFFFFF', padding: '64px 56px', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ flex: '999 1 480px', minWidth: 0 }}>
            <h2 style={{ margin: 0, fontSize: 40, lineHeight: 1.12, fontWeight: 800, letterSpacing: '-0.02em' }}>Building an app, a Salesforce org, or both?</h2>
            <p style={{ margin: '14px 0 0', color: '#C3CCDA', maxWidth: 560 }}>Tell us what you need. We’ll match you with the right engineers and suggest an approach in a free consultation.</p>
          </div>
          <BookingButton className="kw-btn kw-pri" style={{ textDecoration: 'none', background: '#C9A66B', color: '#0A1830', padding: '17px 30px', borderRadius: 8, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 10 }}>Talk to our team<Arrow /></BookingButton>
        </div>
      </section>
    </>
  );
}
