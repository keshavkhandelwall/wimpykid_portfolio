import { useState } from 'react';
import { music } from '../data/portfolio';

// A doodled cassette taped to the corner of the page that opens a Spotify player.
// The player stays mounted once opened, so the song keeps going when it's hidden.
export default function MusicPlayer() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const toggle = () => {
    setOpen((o) => !o);
    setLoaded(true);
  };

  return (
    <div className={`music${open ? ' is-open' : ''}${loaded ? ' is-loaded' : ''}`}>
      <div className="music-panel" aria-hidden={!open}>
        <p className="music-title">mixtape vol. 1 <span>— {music.label}</span></p>
        {loaded && (
          <iframe
            title={`${music.label} on Spotify`}
            src={music.spotifyEmbed}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        )}
      </div>
      <button
        type="button"
        className="music-tape"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? 'Hide the music player' : `Play ${music.label}`}
      >
        <svg viewBox="0 0 64 42" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 4 Q3 2 5 2 L59 2 Q61 2 61 4 L61 38 Q61 40 59 40 L5 40 Q3 40 3 38 Z" />
          <path d="M10 8 L54 8 L54 26 L10 26 Z" />
          <g className="music-reel"><circle cx="22" cy="17" r="5" /><path d="M22 12 L22 22 M17 17 L27 17" /></g>
          <g className="music-reel"><circle cx="42" cy="17" r="5" /><path d="M42 12 L42 22 M37 17 L47 17" /></g>
          <path d="M16 40 L20 32 L44 32 L48 40" />
        </svg>
        <span>{open ? 'hide' : 'play'}</span>
      </button>
    </div>
  );
}
