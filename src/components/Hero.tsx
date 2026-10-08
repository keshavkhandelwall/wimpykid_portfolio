import { Link } from 'react-router-dom';
import { portfolio } from '../data/portfolio';
import ComicPanel from './ComicPanel';
import { PaperPlane } from './doodles/Doodles';

const heroLines = [
  "Welcome to my diary. Don't touch anything!",
  "Hey! I said DON'T touch anything!",
  'Okay fine. Scroll down, I built stuff.',
  'Seriously, stop poking me.',
  "...you're still here? Go see my projects!",
];

export default function Hero() {
  return (
    <>
      <PaperPlane />
      <h1 className="entry-title">Hey, I&apos;m <span className="ink-accent">{portfolio.name}</span></h1>
      <p className="entry-sub">{portfolio.role}</p>

      <p>{portfolio.intro}</p>

      <ComicPanel lines={heroLines} />

      <p>{portfolio.diaryIntro}</p>

      <p className="entry-actions">
        <Link to="/projects" className="ink-link">See what I built →</Link>
        <a href={portfolio.resumeUrl} download className="ink-link">Grab my resume ↓</a>
      </p>
    </>
  );
}
