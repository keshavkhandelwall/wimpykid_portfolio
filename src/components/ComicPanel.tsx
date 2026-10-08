import { portfolio } from '../data/portfolio';

interface ComicPanelProps {
  bubble: string;
  /** put the doodle on the left and the speech bubble on the right */
  flip?: boolean;
}

// a Wimpy-style comic panel: rounded ink frame, the doodle, one speech bubble
export default function ComicPanel({ bubble, flip = false }: ComicPanelProps) {
  return (
    <figure className={`diary-panel${flip ? ' is-flipped' : ''}`}>
      <p className="panel-bubble">{bubble}</p>
      <img src="/keshav-ink.png" alt={`${portfolio.name}, drawn as a cartoon`} />
    </figure>
  );
}
