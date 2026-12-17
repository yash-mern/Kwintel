import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import BookingButton from './BookingButton';

const NAV = [
  { to: '/salesforce', label: 'Salesforce' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/industries', label: 'Industries' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const SERVICES = [
  { to: '/services#fullstack', title: 'Full Stack Development', text: 'MERN, Java and Python applications' },
  { to: '/salesforce', title: 'Salesforce Services', text: 'Implementation to managed support' },
  { to: '/services#cloud', title: 'Cloud, QA and Support', text: 'DevOps, testing and maintenance' },
  { to: '/services#teams', title: 'Dedicated Teams', text: 'Engineers who join your team' },
];

const linkColor = ({ isActive }: { isActive: boolean }) => ({ color: isActive ? '#C9A66B' : '#FFFFFF' });

const Arrow = ({ size = 16 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className="kw-hdr" style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(15,35,65,.82)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
      <div className="kw-prog" style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: 2, background: '#C9A66B', transformOrigin: 'left', transform: 'scaleX(0)' }} />
      <nav aria-label="Main" style={{ maxWidth: 1240, margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <Link to="/" aria-label="Kwintel home" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <Logo mark={34} word={27} />
        </Link>

        <div className="kw-nav-desktop" style={{ alignItems: 'center', gap: 30, fontSize: 15, fontWeight: 500 }}>
          <div className="kw-dd">
            <NavLink to="/services" className="kw-link" style={({ isActive }) => ({ ...linkColor({ isActive }), display: 'inline-flex', alignItems: 'center', gap: 6 })}>
              Services
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </NavLink>
            <div className="kw-menu" style={{ position: 'absolute', top: 40, left: -24, width: 560, background: '#FFFFFF', borderRadius: 12, boxShadow: '0 24px 60px rgba(10,24,48,.28)', padding: 12, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 4 }}>
              {SERVICES.map(s => (
                <Link key={s.title} to={s.to} className="kw-mi" style={{ textDecoration: 'none', padding: 14, borderRadius: 8 }}>
                  <p style={{ margin: 0, fontWeight: 700, color: '#0F2341' }}>{s.title}</p>
                  <p style={{ margin: '2px 0 0', fontSize: 13, color: '#4A5568' }}>{s.text}</p>
                </Link>
              ))}
            </div>
          </div>
          {NAV.map(n => (
            <NavLink key={n.to} to={n.to} className="kw-link" style={linkColor}>{n.label}</NavLink>
          ))}
          <BookingButton className="kw-btn kw-pri" style={{ textDecoration: 'none', background: '#C9A66B', color: '#0A1830', padding: '12px 20px', borderRadius: 8, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            Get a free consultation<Arrow />
          </BookingButton>
        </div>

        <button type="button" className="kw-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="kw-mobile-menu" onClick={() => setOpen(o => !o)}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      <div id="kw-mobile-menu" className={`kw-mobile ${open ? 'is-open' : ''}`}>
        <p className="kw-mobile-label">Services</p>
        {SERVICES.map(s => (
          <Link key={s.title} to={s.to} className="kw-mobile-sub">{s.title}</Link>
        ))}
        <div className="kw-mobile-rule" />
        {NAV.map(n => (
          <NavLink key={n.to} to={n.to} className="kw-mobile-link" style={linkColor}>{n.label}</NavLink>
        ))}
        <BookingButton className="kw-btn kw-pri kw-mobile-cta" onClick={() => setOpen(false)}>Get a free consultation<Arrow size={18} /></BookingButton>
      </div>
    </header>
  );
}
