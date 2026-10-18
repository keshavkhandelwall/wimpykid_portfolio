import { useEffect, useRef } from 'react';

interface DiaryClipProps {
  src: string;
  label: string;
  /** 'panel' sits full-width between paragraphs; 'margin' floats beside the text */
  variant?: 'panel' | 'margin';
  /** margin clips: how many rules tall the clip is */
  lines?: number;
  /** margin clips: how far to zoom in, since the doodle often fills only the middle */
  zoom?: number;
}

// longest side the clip is processed at; the clips are 1080px, which is far more than needed
const MAX = 400;
// how close to white a pixel has to be (on its darkest channel) to count as background
const WHITE = 222;
// pixels just darker than that get faded instead of cut, so the outline stays smooth
const SOFT = 28;

// how far the ink lines are thickened before the fill, so the background can't leak
// through small gaps in the sketchy outline into his face or shirt
const SEAL = 3;

// Erase the white background: flood-fill from the edges through near-white pixels,
// so white inside his outline (face, stripes) is kept.
function cutOut(img: ImageData) {
  const { width: w, height: h, data } = img;
  const n = w * h;
  const white = new Uint8Array(n);
  for (let i = 0; i < n; i++) white[i] = Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) >= WHITE ? 1 : 0;

  // thicken the ink: a box dilation of the non-white pixels, done as two passes
  // with a running count so it stays linear in the number of pixels
  const inkRow = new Uint8Array(n);
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let count = 0;
    for (let x = 0; x < Math.min(SEAL, w); x++) count += 1 - white[row + x];
    for (let x = 0; x < w; x++) {
      if (x + SEAL < w) count += 1 - white[row + x + SEAL];
      if (x - SEAL - 1 >= 0) count -= 1 - white[row + x - SEAL - 1];
      inkRow[row + x] = count > 0 ? 1 : 0;
    }
  }
  const sealed = new Uint8Array(n);
  for (let x = 0; x < w; x++) {
    let count = 0;
    for (let y = 0; y < Math.min(SEAL, h); y++) count += inkRow[y * w + x];
    for (let y = 0; y < h; y++) {
      if (y + SEAL < h) count += inkRow[(y + SEAL) * w + x];
      if (y - SEAL - 1 >= 0) count -= inkRow[(y - SEAL - 1) * w + x];
      sealed[y * w + x] = count > 0 ? 1 : 0;
    }
  }

  const seen = new Uint8Array(n);
  const stack: number[] = [];
  const push = (i: number) => {
    if (!seen[i] && white[i] && !sealed[i]) {
      seen[i] = 1;
      stack.push(i);
    }
  };
  for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }

  const fill = () => {
    while (stack.length) {
      const i = stack.pop()!;
      const x = i % w;
      if (x > 0) push(i - 1);
      if (x < w - 1) push(i + 1);
      if (i >= w) push(i - w);
      if (i < w * (h - 1)) push(i + w);
    }
  };
  fill();

  // grow the cut back up to the real outline, only through white pixels, a ring at a time
  for (let ring = 0; ring < SEAL; ring++) {
    const grow: number[] = [];
    for (let i = 0; i < n; i++) {
      if (seen[i] || !white[i]) continue;
      const x = i % w;
      if ((x > 0 && seen[i - 1]) || (x < w - 1 && seen[i + 1]) || (i >= w && seen[i - w]) || (i < n - w && seen[i + w])) grow.push(i);
    }
    for (const i of grow) seen[i] = 1;
  }

  for (let i = 0; i < n; i++) if (seen[i]) data[i * 4 + 3] = 0;

  // soften the fringe: light pixels touching the cut-out fade with how light they are
  for (let i = 0; i < w * h; i++) {
    if (seen[i]) continue;
    const x = i % w;
    const touches = (x > 0 && seen[i - 1]) || (x < w - 1 && seen[i + 1]) || (i >= w && seen[i - w]) || (i < w * (h - 1) && seen[i + w]);
    if (!touches) continue;
    const m = Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
    if (m > WHITE - SOFT) data[i * 4 + 3] = Math.round(255 * (WHITE - m) / SOFT);
  }
}

// one of the Canva doodle clips, drawn without its white background: it plays once
// when it scrolls into view, and clicking it plays it again
export default function DiaryClip({ src, label, variant = 'panel', lines = 6, zoom = 1.45 }: DiaryClipProps) {
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const v = video.current;
    const c = canvas.current;
    if (!v || !c) return;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    let frame = 0;

    const draw = () => {
      if (!v.videoWidth) return;
      const s = Math.min(1, MAX / Math.max(v.videoWidth, v.videoHeight));
      const w = Math.round(v.videoWidth * s);
      const h = Math.round(v.videoHeight * s);
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      ctx.drawImage(v, 0, 0, w, h);
      const img = ctx.getImageData(0, 0, w, h);
      cutOut(img);
      ctx.putImageData(img, 0, 0);
    };

    const loop = () => {
      draw();
      if (!v.paused && !v.ended) frame = requestAnimationFrame(loop);
    };
    const onPlay = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(loop); };

    v.addEventListener('play', onPlay);
    v.addEventListener('seeked', draw);
    v.addEventListener('loadeddata', draw);

    // nothing is downloaded until the clip is about to scroll into view
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      // show the finished drawing instead of playing it
      v.addEventListener('loadedmetadata', () => { v.currentTime = Math.max(0, v.duration - 0.05); }, { once: true });
    }
    let fetched = false;
    const near = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !fetched) {
        fetched = true;
        v.preload = 'auto';
        v.load();
        near.disconnect();
      }
    }, { rootMargin: '400px 0px' });
    near.observe(c);

    let observer: IntersectionObserver | undefined;
    if (!reduced) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => {});
          observer?.disconnect();
        }
      }, { threshold: 0.5 });
      observer.observe(c);
    }

    return () => {
      near.disconnect();
      observer?.disconnect();
      cancelAnimationFrame(frame);
      v.removeEventListener('play', onPlay);
      v.removeEventListener('seeked', draw);
      v.removeEventListener('loadeddata', draw);
    };
  }, []);

  const replay = () => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  return (
    <figure
      className={`diary-clip diary-clip-${variant}`}
      style={variant === 'margin' ? { ['--clip-lines' as string]: lines, ['--clip-zoom' as string]: zoom } : undefined}
    >
      <button type="button" className="diary-clip-play" onClick={replay} aria-label={`Play again: ${label}`}>
        <canvas ref={canvas} role="img" aria-label={label} />
      </button>
      <video ref={video} src={src} muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
    </figure>
  );
}
