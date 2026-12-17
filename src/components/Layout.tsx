import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import Header from './Header';
import Footer from './Footer';
import ScrollManager from './ScrollManager';

export default function Layout() {
  return (
    <div style={{ background: '#F6F5F1', color: '#0F2341', fontFamily: 'Inter, system-ui, sans-serif', fontSize: '16px', lineHeight: 1.6 }}>
      <ScrollManager />
      <a href="#main" className="kw-skip">Skip to content</a>
      <TopBar />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
