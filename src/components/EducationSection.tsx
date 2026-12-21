import { activities, certifications, education } from '../data';
import Section from './Section';

export default function EducationSection() {
  return (
    <Section id="education" eyebrow="Learning & achievements" title="Education & Certifications">
      <div className="edu-grid">
        <div className="edu-col">
          <h3 className="col-title">🎓 Education</h3>
          {education.map((e) => (
            <div key={e.degree} className="card edu-card">
              <h4>{e.degree}</h4>
              <p>{e.school}</p>
              <span className="pill">{e.date}</span>
            </div>
          ))}

          <h3 className="col-title">🎉 Co-Curricular</h3>
          {activities.map((a) => (
            <div key={a} className="card edu-card">
              <p>{a}</p>
            </div>
          ))}
        </div>

        <div className="edu-col">
          <h3 className="col-title">🏅 Certifications</h3>
          {certifications.map((c) => (
            <div key={c.name} className="card cert-card">
              <span className="cert-icon">✓</span>
              <div>
                <h4>{c.name}</h4>
                <p>{c.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
