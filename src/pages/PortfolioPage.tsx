import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Interests from '../components/Interests';
import Contact from '../components/Contact';

// one long diary page; each old chapter path now scrolls to its section
export const sections = [
  { id: 'hello', path: '/hello', label: 'Hello', Content: Hero },
  { id: 'about', path: '/about-me', label: 'About', Content: About },
  { id: 'projects', path: '/projects', label: 'Projects', Content: Projects },
  { id: 'skills', path: '/skills', label: 'Skills', Content: Skills },
  { id: 'interests', path: '/interests', label: 'Interests', Content: Interests },
  { id: 'contact', path: '/contact', label: 'Contact', Content: Contact },
];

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
    </div>
  );
}
