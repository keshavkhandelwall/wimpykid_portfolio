import { portfolio } from '../data/portfolio';
import ComicPanel from './ComicPanel';

export default function About() {
  const [first, ...rest] = portfolio.about;

  return (
    <>
      <h1 className="entry-title">About Me</h1>

      <p>{first}</p>

      <ComicPanel bubble="I call myself the protagonist. It's my diary, I'm allowed." flip />

      {rest.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

      <h2 className="entry-heading">Quick facts</h2>
      <ul className="ink-list">
        {portfolio.quickFacts.map((fact) => <li key={fact}>{fact}</li>)}
      </ul>
    </>
  );
}
