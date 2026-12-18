/** Thin bar above the header: address, email and hours. Hidden on phones (see global.css). */
export default function TopBar() {
  return (
    <div className="kw-topbar" style={{ background: '#0A1830', color: '#B7C0CF', fontSize: 13 }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '8px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px 24px' }}>
        <span>SEZ, Magarpatta City, Pune, India</span>
        <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 20px' }}>
          <a href="mailto:kwintelbusiness@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>kwintelbusiness@gmail.com</a>
          <span>Mon–Fri · 9:30 AM–6:30 PM IST</span>
        </span>
      </div>
    </div>
  );
}
