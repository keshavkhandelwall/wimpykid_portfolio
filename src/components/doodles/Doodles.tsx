import { useEffect, useRef, useState } from 'react';
import InkDoodle from './InkDoodle';
import { KESHAV_EVENT } from '../KeshavDoodle';

/* Hand-drawn ink doodles for the diary page. They all draw in `currentColor`,
   so they follow the light/dark ink, and draw themselves in when seen. */

// a paper plane looping across the top of the page
export function PaperPlane() {
  return (
    <div className="plane-sky" aria-hidden="true">
      <div className="plane-flight">
        <InkDoodle viewBox="0 0 50 42" label="" className="paper-plane">
          <path className="ink" pathLength={1} d="M3 22 L47 4 L31 38 L23 27 Z" />
          <path className="ink" pathLength={1} d="M47 4 L23 27 L21 37 L28 31" />
        </InkDoodle>
      </div>
    </div>
  );
}

// a pencil that keeps scribbling the same squiggle
export function PencilScribble() {
  return (
    <InkDoodle viewBox="0 0 120 64" label="A pencil scribbling" className="doodle-float pencil-scribble">
      <path className="ink squiggle" pathLength={1} d="M8 48 C 16 36, 24 60, 32 48 S 48 36, 56 48 S 72 60, 80 48 S 96 36, 104 48" />
      <g className="pencil">
        <path className="ink" pathLength={1} d="M0 0 L5 -13 L29 -37 L37 -29 L13 -5 Z" />
        <path className="ink" pathLength={1} d="M5 -13 L13 -5 M25 -41 L41 -25" />
      </g>
    </InkDoodle>
  );
}

// a lightbulb: flickers on when it first appears, click to switch it
export function Lightbulb() {
  const [on, setOn] = useState(true);
  return (
    <button
      type="button"
      className={`doodle-float doodle-btn lightbulb${on ? ' is-on' : ''}`}
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      aria-label={on ? 'Switch the idea bulb off' : 'Switch the idea bulb on'}
    >
      <InkDoodle viewBox="-14 -12 92 108" label="">
        <path className="bulb-glow" d="M32 8 C18 8 10 19 10 31 C10 41 16 47 21 53 C24 57 24 61 24 64 L40 64 C40 61 40 57 43 53 C48 47 54 41 54 31 C54 19 46 8 32 8 Z" />
        <path className="ink" pathLength={1} d="M32 8 C18 8 10 19 10 31 C10 41 16 47 21 53 C24 57 24 61 24 64 L40 64 C40 61 40 57 43 53 C48 47 54 41 54 31 C54 19 46 8 32 8 Z" />
        <path className="ink" pathLength={1} d="M24 71 L40 71 M25 78 L39 78 M28 85 L36 85" />
        <path className="ink" pathLength={1} d="M27 52 L29 38 L33 45 L36 36" />
        <g className="bulb-rays">
          <path d="M4 8 L-4 0 M60 8 L68 0 M-2 31 L-11 31 M66 31 L75 31 M32 -2 L32 -10" />
        </g>
      </InkDoodle>
    </button>
  );
}

// a cup of chai with wiggly steam; click for a sip
export function ChaiCup() {
  const [sips, setSips] = useState(0);
  const [slurp, setSlurp] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const sip = () => {
    setSips((n) => n + 1);
    setSlurp(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSlurp(false), 1100);
  };

  return (
    <button
      type="button"
      className={`doodle-float doodle-btn chai-cup${slurp ? ' is-sipping' : ''}`}
      onClick={sip}
      aria-label={`Take a sip of chai (${sips} so far)`}
    >
      <InkDoodle viewBox="0 0 80 96" label="">
        <g className="steam">
          <path d="M28 36 C22 28 34 22 28 12" />
          <path d="M40 38 C34 30 46 24 40 14" />
          <path d="M52 36 C46 28 58 22 52 12" />
        </g>
        <g className="cup">
          <path className="ink" pathLength={1} d="M14 44 L18 84 C18 88 22 90 26 90 L50 90 C54 90 58 88 58 84 L62 44 Z" />
          <path className="ink" pathLength={1} d="M61 54 C74 52 76 70 59 72" />
          <path className="ink" pathLength={1} d="M16 51 C30 55 46 55 60 51" />
          <path className="ink" pathLength={1} d="M6 93 C20 96 56 96 74 93" />
        </g>
      </InkDoodle>
      <span className="doodle-note" aria-hidden="true">slurp!</span>
    </button>
  );
}

// an envelope that opens on hover or click and lets a letter peek out
export function Envelope() {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      className={`doodle-float doodle-btn envelope${open ? ' is-open' : ''}`}
      onClick={() => setOpen((v) => !v)}
      aria-pressed={open}
      aria-label={open ? 'Close the envelope' : 'Open the envelope'}
    >
      <InkDoodle viewBox="0 -24 100 104" label="">
        <g className="letter">
          <path className="paper-fill" d="M18 46 L18 10 L82 10 L82 46 Z" />
          <path className="ink" pathLength={1} d="M18 46 L18 10 L82 10 L82 46" />
          <path className="ink" pathLength={1} d="M28 20 L72 20 M28 28 L64 28 M28 36 L56 36" />
        </g>
        <path className="paper-fill" d="M8 30 L8 74 L92 74 L92 30 L50 58 Z" />
        <path className="ink" pathLength={1} d="M8 30 L8 74 L92 74 L92 30 M8 74 L40 52 M92 74 L60 52" />
        <path className="ink flap" pathLength={1} d="M8 30 L50 58 L92 30" />
      </InkDoodle>
    </button>
  );
}

const BUGS = 3;

function Bug() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <g className="bug-legs">
        <path d="M18 12 L14 4 M24 12 L28 4 M18 28 L14 36 M24 28 L28 36 M12 14 L8 7 M12 26 L8 33" />
      </g>
      <ellipse cx={18} cy={20} rx={10} ry={8} fill="var(--paper)" />
      <path d="M8 20 L28 20" />
      <circle cx={31} cy={20} r={4} fill="var(--paper)" />
      <path d="M34 17 L39 13 M34 23 L39 27" />
    </svg>
  );
}

// a few bugs crawl round the projects; click to squash them
export function BugHunt() {
  const [squashed, setSquashed] = useState<boolean[]>(() => Array(BUGS).fill(false));
  const [round, setRound] = useState(0);
  const fixed = squashed.filter(Boolean).length;

  // once they're all squashed, a fresh batch crawls in
  useEffect(() => {
    if (fixed < BUGS) return;
    const t = window.setTimeout(() => {
      setSquashed(Array(BUGS).fill(false));
      setRound((r) => r + 1);
    }, 3500);
    return () => window.clearTimeout(t);
  }, [fixed]);

  return (
    <div className="bug-hunt">
      {squashed.map((dead, i) => (
        <button
          key={`${round}-${i}`}
          type="button"
          className={`bug${dead ? ' is-squashed' : ''}`}
          style={{ ['--i' as string]: i }}
          onClick={() => {
            setSquashed((s) => s.map((v, j) => (j === i ? true : v)));
            window.dispatchEvent(new CustomEvent(KESHAV_EVENT, { detail: 'shocked' }));
          }}
          disabled={dead}
          aria-label="Squash this bug"
        >
          <Bug />
          <span className="splat" aria-hidden="true" />
        </button>
      ))}
      <p className="bug-count" aria-live="polite">
        {fixed === BUGS ? 'all bugs fixed! ✓' : `bugs fixed: ${fixed}/${BUGS}`}
      </p>
    </div>
  );
}
