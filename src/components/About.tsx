import { portfolio } from '../data/portfolio';

export default function About() {
  return (
    <>
      <h2 className="entry-title">About Me</h2>

      {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

      <h3 className="entry-heading">Quick facts</h3>
      <ul className="ink-list">
        {portfolio.quickFacts.map((fact) => <li key={fact}>{fact}</li>)}
      </ul>
    </>
  );
}
