import { Link } from 'react-router-dom';
import { portfolio } from '../data/portfolio';
import { useTheme } from '../theme';

const tabs = [
  ['hello', '/hello', 'Hello'],
  ['about', '/about-me', 'About'],
  ['projects', '/projects', 'Projects'],
  ['skills', '/skills', 'Skills'],
  ['interests', '/interests', 'Interests'],
  ['contact', '/contact', 'Contact'],
] as const;

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
      <circle cx={12} cy={12} r={4.2} />
      <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.9 1.9M16.8 16.8l1.9 1.9M5.3 18.7l1.9-1.9M16.8 7.2l1.9-1.9" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z" />
    </svg>
  );
}

export default function Navbar({ active }: { active: string }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header className="diary-bar">
      <Link to="/" className="diary-bar-title">📓 {portfolio.siteTitle}</Link>
      <nav className="diary-tabs" aria-label="Chapters">
        <ul>
          {tabs.map(([id, to, label]) => (
            <li key={id}>
              <Link to={to} className={id === active ? 'active' : undefined} aria-current={id === active ? 'location' : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="diary-bar-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggle}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
        <a href={portfolio.resumeUrl} download className="resume-link">Resume ↓</a>
      </div>
    </header>
  );
}
