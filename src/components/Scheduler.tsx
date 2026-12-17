import { useEffect, useRef, useState } from 'react';
import { CALENDLY_URL, calendlyLink, loadCalendly } from '../lib/calendly';

const EMAIL = 'kwintelbusiness@gmail.com';

/**
 * The Calendly scheduler embedded in a card. Until CALENDLY_URL is set (or if Calendly fails to load)
 * it shows a booking card that falls back to email, so visitors always have a way to reach us.
 */
export default function Scheduler() {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!CALENDLY_URL) return;
    let cancelled = false;
    loadCalendly()
      .then(() => {
        if (cancelled || !ref.current) return;
        ref.current.innerHTML = '';
        window.Calendly!.initInlineWidget({ url: calendlyLink, parentElement: ref.current });
      })
      .catch(() => !cancelled && setFailed(true));
    return () => { cancelled = true; };
  }, []);

  const card: React.CSSProperties = { background: '#FFFFFF', color: '#0F2341', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 2px rgba(15,35,65,.06), 0 30px 60px -20px rgba(10,24,48,.35)' };

  if (CALENDLY_URL && !failed) {
    return (
      <div className="kw-reveal" style={card}>
        <div ref={ref} style={{ minWidth: 300, height: 700 }} aria-label="Book a meeting with Kwintel" />
      </div>
    );
  }

  return (
    <div className="kw-reveal" style={{ ...card, padding: '48px 36px', textAlign: 'center' }}>
      <div style={{ width: 64, height: 64, margin: '0 auto 22px', borderRadius: 16, background: '#F3ECDF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#0F2341" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4M9 15l2 2 4-4" /></svg>
      </div>
      <p style={{ margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 24 }}>Book a free 30-minute consultation</p>
      <p style={{ margin: '10px auto 26px', color: '#4A5568', maxWidth: 380 }}>
        {failed ? 'The scheduler didn’t load.' : 'Online booking is coming soon.'} Email us and we’ll send you a time that suits you, within one business day.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
        {failed && (
          <a href={calendlyLink} target="_blank" rel="noopener noreferrer" className="kw-btn kw-pri" style={{ textDecoration: 'none', background: '#C9A66B', color: '#0A1830', padding: '14px 24px', borderRadius: 8, fontWeight: 700 }}>Open the scheduler</a>
        )}
        <a href={`mailto:${EMAIL}?subject=Free%20consultation`} className="kw-btn" style={{ textDecoration: 'none', background: failed ? 'transparent' : '#0F2341', color: failed ? '#0F2341' : '#FFFFFF', border: failed ? '1.5px solid #C9CED8' : 0, padding: '14px 24px', borderRadius: 8, fontWeight: 700 }}>Email {EMAIL}</a>
      </div>
    </div>
  );
}
