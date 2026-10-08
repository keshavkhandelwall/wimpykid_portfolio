import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface InkDoodleProps {
  viewBox: string;
  label: string;
  className?: string;
  children: ReactNode;
}

// An ink drawing that draws itself the first time it scrolls into view.
// Give each stroke `className="ink"` and `pathLength={1}` to have it drawn in.
export default function InkDoodle({ viewBox, label, className = '', children }: InkDoodleProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setDrawn(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={`ink-doodle${drawn ? ' is-drawn' : ''} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}
