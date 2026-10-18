import { useEffect, useRef } from 'react';
import type { Project } from '../data/portfolio';

interface ProjectCardProps {
  project: Project;
  onClose: () => void;
}

// a page taped into the diary over everything else: what the project is, its domain
// and stack, an optional demo video, and a link to the live site.
// Uses a native <dialog>, so Esc and focus just work.
export default function ProjectCard({ project, onClose }: ProjectCardProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  // unmounting removes the dialog from the page, so there's nothing to clean up
  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="project-card"
      aria-labelledby="project-card-title"
      onClose={onClose}
      // a click on the dimmed backdrop lands on the dialog itself
      onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
    >
      <div className="project-card-page">
        <button type="button" className="project-card-close" onClick={() => dialog.current?.close()}>
          ✕ close
        </button>
        <h3 id="project-card-title" className="project-card-title">{project.title}</h3>
        <p>{project.description}</p>
        {project.domain && <p><span className="project-card-label">Domain:</span> {project.domain}</p>}
        <p>
          <span className="project-card-label">Stack:</span>{' '}
          <span className="project-tags">
            {project.tags.map((tag) => <span key={tag}>#{tag}</span>)}
          </span>
        </p>

        {project.video && (
          // only mounted while the card is open, so the page never downloads it otherwise
          <video className="project-card-video" src={`${project.video}#t=0.5`} controls playsInline preload="metadata" />
        )}

        <p className="project-card-actions">
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-card-visit">
              Visit {project.title} ↗
            </a>
          )}
        </p>
      </div>
    </dialog>
  );
}
