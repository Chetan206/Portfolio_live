import { profile } from '../data';
import Section from './Section';

const highlights = [
  { icon: '🚀', title: 'Live Project Experience', text: '8 months building Salesforce solutions for a real industry project.' },
  { icon: '🔐', title: 'Security First', text: 'Profiles, Permission Sets, OWD, Sharing Rules and Role Hierarchy.' },
  { icon: '⚙️', title: 'Automation', text: 'Apex Triggers and Flows that remove manual work.' },
];

export default function About() {
  return (
    <Section id="about" eyebrow="Get to know me" title="About Me">
      <div className="about-grid">
        <div className="about-text">
          <p>{profile.summary}</p>
          <p>
            Alongside Salesforce, I enjoy building modern web interfaces with React.js and
            JavaScript, so I can work across both the CRM platform and the front end.
          </p>
          <ul className="about-meta">
            <li><span>📍</span> {profile.location}</li>
            <li><span>🎓</span> B.Tech CSE, GLA University (2027)</li>
            <li><span>💼</span> Salesforce Developer Intern, CloudEspacio</li>
          </ul>
        </div>
        <div className="about-cards">
          {highlights.map((h) => (
            <div key={h.title} className="card highlight">
              <span className="highlight-icon">{h.icon}</span>
              <div>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
