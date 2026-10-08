import { useEffect, useRef } from 'react';
import { portfolio } from '../data/portfolio';
import { KESHAV_EVENT } from './KeshavDoodle';
import ComicPanel from './ComicPanel';
import { Envelope } from './doodles/Doodles';

const links = [
  {
    label: 'Email',
    value: portfolio.email,
    href: `mailto:${portfolio.email}`,
    icon: (
      <>
        <rect x={2} y={4} width={18} height={14} rx={2} />
        <path d="M2 6 L11 13 L20 6" />
      </>
    ),
  },
  {
    label: 'GitHub',
    value: portfolio.social.github.replace('https://', ''),
    href: portfolio.social.github,
    icon: (
      <>
        <circle cx={11} cy={11} r={9} />
        <path d="M8 17 C8 13 7 11 7 9 C7 7 8.5 5.5 11 5.5 C13.5 5.5 15 7 15 9 C15 11 14 13 14 17" />
      </>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'say hi on LinkedIn',
    href: portfolio.social.linkedin,
    icon: (
      <>
        <rect x={2} y={2} width={18} height={18} rx={3} />
        <path d="M7 10 L7 16 M11 10 L11 16 M11 12 C11 10 16 9 16 13 L16 16" />
      </>
    ),
  },
  {
    label: 'Twitter / X',
    value: 'come yell at me',
    href: portfolio.social.x,
    icon: <path d="M4 16 L18 6 M4 6 L18 16" />,
  },
];

export default function Contact() {
  const list = useRef<HTMLUListElement>(null);

  // he waves whenever the contact details come into view
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.dispatchEvent(new CustomEvent(KESHAV_EVENT, { detail: 'wave' }));
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Envelope />
      <h2 className="entry-title">Say Hello!</h2>

      <p>Got a cool project? A question? Just want to chat? I don&apos;t bite. Mostly.</p>

      <ComicPanel greeting="Write to me! I actually read my email." flip />

      <ul ref={list} className="contact-list">
        {links.map(({ label, value, href, icon }) => (
          <li key={label}>
            <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {icon}
            </svg>
            <span className="contact-label">{label}:</span>
            <a
              href={href}
              className="ink-link"
              {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            >
              {value}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
