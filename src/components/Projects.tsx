import { projects } from '../data/portfolio';
import { BugHunt } from './doodles/Doodles';

export default function Projects() {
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
              {project.title}
            </h3>
            <p>{project.description}</p>
            <p className="project-tags">
              {project.tags.map((tag) => <span key={tag}>#{tag}</span>)}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}
