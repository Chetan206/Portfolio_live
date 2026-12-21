import { skillGroups } from '../data';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="What I work with" title="Skills & Tools">
      <div className="skills-grid">
        {skillGroups.map((group, i) => (
          <div
            key={group.title}
            className={`card skill-card ${i === 0 ? 'featured' : ''}`}
          >
            <div className="skill-head">
              <span className="skill-icon">{group.icon}</span>
              <h3>{group.title}</h3>
            </div>
            <div className="chips">
              {group.items.map((item) => (
                <span key={item} className="chip">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
