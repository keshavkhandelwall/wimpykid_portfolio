import { Link } from 'react-router-dom';
import { portfolio } from '../data/portfolio';
import ComicPanel from './ComicPanel';
import KeshavHop from './KeshavHop';
import { PaperPlane } from './doodles/Doodles';

export default function Hero() {
  return (
    <>
      <PaperPlane />
      <h1 className="entry-title">Hey, I&apos;m <span className="ink-accent">{portfolio.name}</span></h1>
      <p className="entry-sub">{portfolio.role}</p>

      <p>{portfolio.intro}</p>

      <ComicPanel greeting="Welcome to my diary. Don't touch anything!" />

      <KeshavHop caption="Deadlines? I just jump over them." word="deadline" />

      <p>{portfolio.diaryIntro}</p>

      <p className="entry-actions">
        <Link to="/projects" className="ink-link">See what I built →</Link>
        <a href={portfolio.resumeUrl} download className="ink-link">Grab my resume ↓</a>
      </p>
    </>
  );
}
