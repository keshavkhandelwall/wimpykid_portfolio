import {
  CoffeeIcon,
  ReadingIcon,
  GamingIcon,
  MusicIcon,
  DesignIcon,
  MoviesIcon,
  SciFiIcon,
  AiMlIcon,
  TravellingIcon,
  PhotographyIcon,
  PlantsIcon,
  CatsIcon,
} from './DoodleIcons';
import ComicPanel from './ComicPanel';

const interests = [
  { label: 'Coffee', Icon: CoffeeIcon },
  { label: 'Reading', Icon: ReadingIcon },
  { label: 'Gaming', Icon: GamingIcon },
  { label: 'Music', Icon: MusicIcon },
  { label: 'Design', Icon: DesignIcon },
  { label: 'Movies', Icon: MoviesIcon },
  { label: 'Sci-Fi', Icon: SciFiIcon },
  { label: 'AI / ML', Icon: AiMlIcon },
  { label: 'Travelling', Icon: TravellingIcon },
  { label: 'Photography', Icon: PhotographyIcon },
  { label: 'Plants', Icon: PlantsIcon },
  { label: 'Cats', Icon: CatsIcon },
];

export default function Interests() {
  return (
    <>
      <h1 className="entry-title">When I&apos;m Not Coding</h1>

      <p>Believe it or not, I do stuff that isn&apos;t code. When I&apos;m not at my desk, you&apos;ll probably find me doing one of these:</p>

      <ul className="doodle-list">
        {interests.map(({ label, Icon }) => (
          <li key={label}>
            <Icon size={26} />
            <span>{label}</span>
          </li>
        ))}
      </ul>

      <ComicPanel bubble="Yes, I'm on my 4th cup of chai. No, I won't stop." />
    </>
  );
}
