import { portfolio } from '../data/portfolio';
import { PencilScribble } from './doodles/Doodles';
import DiaryClip from './DiaryClip';

export default function About() {
  return (
    <>
      <PencilScribble />
      <h2 className="entry-title">About Me</h2>

      <DiaryClip variant="margin" zoom={1.1} src="/clips/head-scratch.mp4" label="Keshav scratches his head and grins" />

      {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

      <h3 className="entry-heading">Quick facts</h3>
      <ul className="ink-list">
        {portfolio.quickFacts.map((fact) => <li key={fact}>{fact}</li>)}
      </ul>
    </>
  );
}
