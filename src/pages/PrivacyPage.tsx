import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

const EMAIL = 'kwintelbusiness@gmail.com';
const UPDATED = '17 December 2026';

const h2: React.CSSProperties = { margin: '48px 0 14px', fontSize: 26, lineHeight: 1.2, fontWeight: 800, letterSpacing: '-0.01em' };
const p: React.CSSProperties = { margin: '0 0 14px', color: '#33404F' };
const ul: React.CSSProperties = { margin: '0 0 14px', paddingLeft: 22, color: '#33404F', display: 'flex', flexDirection: 'column', gap: 8 };
const mail = <a href={`mailto:${EMAIL}`} style={{ color: '#8A6A35', fontWeight: 600 }}>{EMAIL}</a>;

export default function PrivacyPage() {
  usePageMeta('Privacy Policy | Kwintel', 'How Kwintel collects, uses and protects personal information shared through our website and consultation bookings.');

  return (
    <>
      <section id="top" className="kw-page-hero">
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '160px 24px 80px' }}>
          <p className="kw-in" style={{ margin: '0 0 28px', fontSize: 14, color: '#9FAABD' }}>
            <Link to="/" className="kw-link" style={{ color: '#9FAABD' }}>Home</Link>{'  /  '}<span style={{ color: '#FFFFFF' }}>Privacy Policy</span>
          </p>
          <h1 className="kw-in" style={{ margin: 0, fontSize: 56, lineHeight: 1.06, fontWeight: 800, letterSpacing: '-0.02em', animationDelay: '.1s' }}>
            Privacy <span className="kw-serif">Policy</span>
          </h1>
          <p className="kw-in" style={{ margin: '20px 0 0', fontSize: 17, color: '#C3CCDA', animationDelay: '.2s' }}>Last updated: {UPDATED}</p>
        </div>
      </section>

      <section style={{ background: '#FFFFFF' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '72px 24px 112px', fontSize: 17 }}>
          <p style={p}>
            This policy explains what personal information Kwintel (“we”, “us”) collects when you visit this website or book a
            consultation with us, why we collect it, and the choices you have. Kwintel is based in SEZ, Magarpatta City, Hadapsar,
            Pune 411013, India. We process personal data in line with India’s Digital Personal Data Protection Act, 2023.
          </p>

          <h2 style={h2}>What we collect</h2>
          <p style={p}>When you book a consultation or email us, we collect the information you choose to give us:</p>
          <ul style={ul}>
            <li>your name, email address and, if you provide it, your phone number;</li>
            <li>your company name;</li>
            <li>details about your project: the service you need, approximate budget, project description and whether you would like an NDA;</li>
            <li>the date and time of the meeting you book, and anything you tell us during the call or by email.</li>
          </ul>
          <p style={p}>
            When you browse the website, our hosting provider automatically records standard technical information such as your IP
            address, browser type and the pages requested. This website does not use advertising cookies or tracking cookies of its own.
          </p>

          <h2 style={h2}>How we use it</h2>
          <ul style={ul}>
            <li>to arrange and hold the consultation you booked, and to send you the meeting invitation and reminders;</li>
            <li>to reply to your questions and prepare a proposal if you ask for one;</li>
            <li>to keep a record of our conversations with prospective and current clients;</li>
            <li>to keep the website secure and working properly.</li>
          </ul>
          <p style={p}>
            We use your information only for these purposes. We do not sell your personal information, and we do not add you to a
            marketing mailing list without your permission.
          </p>

          <h2 style={h2}>Services we use</h2>
          <p style={p}>We rely on a small number of trusted providers, who process data on our behalf:</p>
          <ul style={ul}>
            <li><strong>Calendly</strong>: our booking tool. When you book a meeting, your details and answers are collected and stored by Calendly. The booking calendar on this site is provided by Calendly and may set its own cookies. See <a href="https://calendly.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#8A6A35' }}>Calendly’s privacy notice</a>.</li>
            <li><strong>Google Workspace</strong> (Gmail, Google Calendar and Google Meet): to send emails, schedule meetings and hold video calls.</li>
            <li><strong>Netlify</strong>: hosts this website.</li>
            <li><strong>Google Fonts</strong>: provides the fonts used on this website, which means your browser connects to Google’s servers.</li>
          </ul>
          <p style={p}>
            Some of these providers may store data outside India. We use reputable providers that protect personal data with
            appropriate safeguards.
          </p>

          <h2 style={h2}>How long we keep it</h2>
          <p style={p}>
            We keep enquiry and booking information for as long as needed to respond to you and for up to 24 months afterwards, unless
            you become a client, in which case we keep what is needed for the work and for our legal and accounting obligations.
            You can ask us to delete your information sooner.
          </p>

          <h2 style={h2}>Your rights</h2>
          <p style={p}>You can ask us to:</p>
          <ul style={ul}>
            <li>tell you what personal information we hold about you;</li>
            <li>correct or update it;</li>
            <li>delete it;</li>
            <li>stop using it for a particular purpose, or withdraw the consent you gave.</li>
          </ul>
          <p style={p}>Email us at {mail} and we will respond within 30 days. You can also nominate someone to exercise these rights for you.</p>

          <h2 style={h2}>Security</h2>
          <p style={p}>
            We take reasonable steps to protect your information, including secure (HTTPS) connections and access controls on the
            accounts we use. No method of sending or storing data is completely secure, but we work to keep your information safe.
          </p>

          <h2 style={h2}>Children</h2>
          <p style={p}>Our services are for businesses. We do not knowingly collect personal information from anyone under 18.</p>

          <h2 style={h2}>Changes to this policy</h2>
          <p style={p}>If we change this policy, we will update it on this page and change the “Last updated” date above.</p>

          <h2 style={h2}>Contact and grievances</h2>
          <p style={p}>
            For any question or complaint about your personal information, contact us at {mail}, or write to Kwintel, SEZ,
            Magarpatta City, Hadapsar, Pune 411013, India. If you are not satisfied with our response, you may contact the Data
            Protection Board of India.
          </p>
        </div>
      </section>
    </>
  );
}
