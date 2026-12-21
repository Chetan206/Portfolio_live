import { projects } from '../data';
import Section from './Section';

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Things I've built" title="Projects">
      <div className="projects-grid">
        {projects.map((project, i) => (
          <article key={project.title} className="card project-card">
            <div className="project-top">
              <span className="project-num">0{i + 1}</span>
              <span className="pill">{project.tag}</span>
            </div>
            <h3>{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <ul className="bullets">
              {project.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="chips">
              {project.tech.map((t) => (
                <span key={t} className="chip small">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
