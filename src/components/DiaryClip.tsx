import { useEffect, useRef } from 'react';

interface DiaryClipProps {
  src: string;
  label: string;
  /** 'panel' sits full-width in a comic frame; 'margin' floats beside the text */
  variant?: 'panel' | 'margin';
}

// one of the Canva doodle clips: it plays once when it scrolls into view,
// and clicking it plays it again
export default function DiaryClip({ src, label, variant = 'panel' }: DiaryClipProps) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // show the finished drawing instead of playing it
      v.addEventListener('loadedmetadata', () => { v.currentTime = Math.max(0, v.duration - 0.05); }, { once: true });
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        v.play().catch(() => {});
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(v);
    return () => observer.disconnect();
  }, []);

  const replay = () => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  return (
    <figure className={`diary-clip diary-clip-${variant}${variant === 'panel' ? ' diary-panel' : ''}`}>
      <button type="button" className="diary-clip-play" onClick={replay} aria-label={`Play again: ${label}`}>
        <video ref={video} src={src} muted playsInline preload="metadata" aria-label={label} />
      </button>
    </figure>
  );
}
