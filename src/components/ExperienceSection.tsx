import { experiences } from '../data';
import Section from './Section';

export default function ExperienceSection() {
  return (
    <Section id="experience" eyebrow="Where I've worked" title="Experience">
      <div className="timeline">
        {experiences.map((exp) => (
          <div key={exp.role} className="timeline-item">
            <span className="timeline-dot" />
            <div className="card timeline-card">
              <div className="timeline-head">
                <div>
                  <h3>{exp.role}</h3>
                  <p className="company">{exp.company}</p>
                </div>
                <span className="pill">{exp.duration}</span>
              </div>
              <ul className="bullets">
                {exp.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
