import KeshavDoodle from './KeshavDoodle';

interface ComicPanelProps {
  /** what the doodle says first; poking him moves on to his other lines */
  greeting: string;
  /** put the doodle on the left and the speech bubble on the right */
  flip?: boolean;
}

// a Wimpy-style comic panel: rounded ink frame around the animated doodle
export default function ComicPanel({ greeting, flip = false }: ComicPanelProps) {
  return (
    <figure className={`diary-panel${flip ? ' is-flipped' : ''}`}>
      <KeshavDoodle greeting={greeting} />
    </figure>
  );
}
