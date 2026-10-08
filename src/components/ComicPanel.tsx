import { useState } from 'react';
import { portfolio } from '../data/portfolio';

interface ComicPanelProps {
  /** what the doodle says; each poke moves on to the next line */
  lines: string[];
  /** put the doodle on the left and the speech bubble on the right */
  flip?: boolean;
}

// a Wimpy-style comic panel: rounded ink frame, the doodle, one speech bubble.
// Poke the doodle and he hops and says the next line.
export default function ComicPanel({ lines, flip = false }: ComicPanelProps) {
  const [line, setLine] = useState(0);
  const [hops, setHops] = useState(0);

  const poke = () => {
    setLine((n) => (n + 1) % lines.length);
    setHops((n) => n + 1);
  };

  return (
    <figure className={`diary-panel${flip ? ' is-flipped' : ''}`}>
      <p className="panel-bubble" key={line} aria-live="polite">{lines[line]}</p>
      <button type="button" className="panel-kid" onClick={poke} aria-label={`Poke ${portfolio.name}`}>
        <img
          key={hops}
          className={hops ? 'is-hopping' : undefined}
          src="/keshav-ink.png"
          alt={`${portfolio.name}, drawn as a cartoon`}
        />
      </button>
    </figure>
  );
}
