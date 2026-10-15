import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MusicPlayer from '../components/MusicPlayer';
import '../doodles.css';
import { sections } from './sections';

export default function PortfolioPage() {
  const { pathname, state } = useLocation();
  const dived = (state as { dived?: boolean } | null)?.dived;
  const [active, setActive] = useState('hello');
  const firstScroll = useRef(true);

  useEffect(() => {
    // jump straight there on arrival, glide when picking a tab
    const behavior = firstScroll.current ? 'instant' : 'smooth';
    firstScroll.current = false;
    const section = sections.find((s) => s.path === pathname);
    if (!section || section.id === 'hello') {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    document.getElementById(section.id)?.scrollIntoView({ behavior });
  }, [pathname]);

  // underline whichever section is on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="diary-desk">
      <Navbar active={active} />
      <main className={`diary-main${dived ? ' dived-in' : ''}`}>
        <div className="diary-sheet">
          {sections.map(({ id, Content }) => (
            <section key={id} id={id} className="diary-section">
              <Content />
            </section>
          ))}
        </div>
      </main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}
