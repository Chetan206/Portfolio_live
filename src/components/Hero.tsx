import { profile, stats } from '../data';
import { useTypewriter } from '../hooks';

export default function Hero() {
  const typed = useTypewriter(profile.typingRoles);

  return (
    <section id="home" className="hero">
      <div className="hero-glow glow-1" />
      <div className="hero-glow glow-2" />
      <div className="grid-bg" />

      <div className="container hero-inner">
        <div className="hero-content">
          <span className="badge">
            <span className="pulse" /> Open to Salesforce Developer roles
          </span>
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero-typed">
            <span className="mono">&gt;</span> {typed}
            <span className="cursor">|</span>
          </p>
          <p className="hero-sub">
            I build efficient and scalable CRM solutions with Apex, Triggers, SOQL, Flows and
            Lightning Web Components, create full stack web apps with React, and turn data into
            insights with SQL, Python, Excel and Power BI.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-ghost">Get In Touch</a>
          </div>
          <div className="hero-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={`mailto:${profile.email}`}>Email ↗</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-frame">
            <img src="/chetan.png" alt={profile.name} className="photo" />
          </div>
          <div className="float-chip chip-1">☁️ Salesforce</div>
          <div className="float-chip chip-2">💻 Full Stack</div>
          <div className="float-chip chip-3">📊 Data Analyst</div>
        </div>
      </div>

      <div className="container">
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="stat-value gradient-text">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
