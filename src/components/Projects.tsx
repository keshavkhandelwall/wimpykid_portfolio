import { useState } from 'react';
import { projects } from '../data/portfolio';
import type { Project } from '../data/portfolio';
import { BugHunt } from './doodles/Doodles';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <>
      <BugHunt />
      <h2 className="entry-title">Stuff I Built</h2>

      <p>Here&apos;s some stuff I actually built. And finished. Mostly.</p>

      <ol className="project-list">
        {projects.map((project, i) => (
          <li key={project.num}>
            <h3 className="project-title">
              <span className="project-num" aria-hidden="true">{i + 1}</span>
              {project.video || project.url ? (
                <button type="button" className="project-open" onClick={() => setOpen(project)}>
                  {project.title}
                  <span className="project-open-hint">{project.video ? '▶ watch' : 'open ↗'}</span>
                </button>
              ) : (
                project.title
              )}
            </h3>
            <p>{project.description}</p>
            {project.domain && <p className="project-domain">Domain: {project.domain}</p>}
            <p className="project-tags">
              {project.tags.map((tag) => <span key={tag}>#{tag}</span>)}
            </p>
          </li>
        ))}
      </ol>

      {open && <ProjectCard project={open} onClose={() => setOpen(null)} />}
    </>
  );
}
