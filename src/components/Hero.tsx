import { Link } from 'react-router-dom';
import { portfolio } from '../data/portfolio';
import DiaryClip from './DiaryClip';
import { PaperPlane } from './doodles/Doodles';

export default function Hero() {
  return (
    <>
      <PaperPlane />
      <h1 className="entry-title">Hey, I&apos;m <span className="ink-accent">{portfolio.name}</span></h1>
      <p className="entry-sub">{portfolio.role}</p>

      <DiaryClip variant="margin" lines={7} zoom={1.15} src="/clips/hello-wave.mp4" label="Keshav gets drawn onto the page and waves hello" />

      <p>{portfolio.intro}</p>

      <p>{portfolio.diaryIntro}</p>

      <p className="entry-actions">
        <Link to="/projects" className="ink-link">See what I built →</Link>
        <a href={portfolio.resumeUrl} download className="ink-link">Grab my resume ↓</a>
      </p>
    </>
  );
}
