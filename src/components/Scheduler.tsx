import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CALENDLY_URL, calendlyInlineLink, calendlyLink, loadCalendly } from '../lib/calendly';

const EMAIL = 'kwintelbusiness@gmail.com';

const Tick = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8A6A35" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none', marginTop: 4 }}><path d="M5 12l5 5 9-10" /></svg>
);

const Fact = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
  <p style={{ margin: 0, display: 'flex', gap: 10, alignItems: 'center', fontSize: 15, fontWeight: 600, color: '#4A5568' }}>{icon}{children}</p>
);

const iconProps = { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: '#8A6A35', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };

/**
 * Booking card for the Contact page: our details panel on the left, Calendly's date and time picker on
 * the right. Until CALENDLY_URL is set, or if Calendly fails to load, the right side offers email instead.
 */
export default function Scheduler() {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const live = !!CALENDLY_URL && !failed;

  useEffect(() => {
    if (!CALENDLY_URL) return;
    let cancelled = false;
    loadCalendly()
      .then(() => {
        if (cancelled || !ref.current) return;
        ref.current.innerHTML = '';
        window.Calendly!.initInlineWidget({ url: calendlyInlineLink, parentElement: ref.current });
      })
      .catch(() => !cancelled && setFailed(true));
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="kw-reveal kw-sched" style={{ background: '#FFFFFF', color: '#0F2341', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 2px rgba(15,35,65,.06), 0 30px 60px -20px rgba(10,24,48,.3)', display: 'flex', flexWrap: 'wrap' }}>
      {/* Details */}
      <div className="kw-sched-info" style={{ flex: '1 1 260px', background: '#FAF9F6', borderRight: '1px solid #E3E5EA', padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <p style={{ margin: '0 0 6px', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#8A6A35' }}>BOOK A MEETING</p>
          <p style={{ margin: 0, fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 22, lineHeight: 1.25 }}>Free 30-minute consultation</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Fact icon={<svg {...iconProps}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>}>30 minutes</Fact>
          <Fact icon={<svg {...iconProps}><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3" /></svg>}>Google Meet</Fact>
          <Fact icon={<svg {...iconProps}><path d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4" /></svg>}>Monday to Friday</Fact>
        </div>
        <ul style={{ listStyle: 'none', margin: 0, padding: '20px 0 0', borderTop: '1px solid #E3E5EA', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15 }}>
          {['A senior engineer or Salesforce consultant', 'Advice on the right approach and stack', 'No obligation, no sales pitch'].map(t => (
            <li key={t} style={{ display: 'flex', gap: 10 }}><Tick />{t}</li>
          ))}
        </ul>
        <p style={{ margin: 'auto 0 0', fontSize: 12, color: '#6B7686' }}>
          By booking, you agree to our <Link to="/privacy" style={{ color: 'inherit' }}>Privacy Policy</Link>.
        </p>
      </div>

      {/* Calendly date and time picker */}
      <div style={{ flex: '999 1 340px', minWidth: 0 }}>
        {live ? (
          <div ref={ref} className="kw-cal" aria-label="Pick a date and time" />
        ) : (
          <div style={{ height: '100%', minHeight: 320, padding: '40px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 16 }}>
            <p style={{ margin: 0, color: '#4A5568', maxWidth: 320 }}>
              {failed ? 'The scheduler didn’t load here.' : 'Online booking is coming soon.'} {failed ? 'You can open it on Calendly, or email us.' : 'Email us and we’ll send you a time that suits you.'}
            </p>
            {failed && <a href={calendlyLink} target="_blank" rel="noopener noreferrer" className="kw-btn kw-pri" style={{ textDecoration: 'none', background: '#C9A66B', color: '#0A1830', padding: '14px 24px', borderRadius: 8, fontWeight: 700 }}>Open the scheduler</a>}
            <a href={`mailto:${EMAIL}?subject=Free%20consultation`} style={{ color: '#0F2341', fontWeight: 700 }}>{EMAIL}</a>
          </div>
        )}
      </div>
    </div>
  );
}
