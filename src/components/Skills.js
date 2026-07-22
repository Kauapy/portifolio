import { useState } from 'react';
import { skills } from '../data';
import useReveal from './useReveal';

function SkillCard({ skill }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      className={`skill-card ${flipped ? 'is-flipped' : ''}`}
      style={{ '--accent': skill.color }}
      onClick={() => setFlipped((f) => !f)}
      aria-label={`${skill.name} — clique para ver detalhes`}
    >
      <div className="skill-inner">
        <div className="skill-face skill-front">
          <span className="skill-icon">{skill.icon}</span>
          <span className="skill-name">{skill.name}</span>
        </div>
        <div className="skill-face skill-back">
          <span className="skill-since">{skill.since}</span>
          <div className="skill-bar">
            <div className="skill-bar-fill" style={{ width: `${skill.level}%` }} />
          </div>
          <span className="skill-level">{skill.level}%</span>
        </div>
      </div>
    </button>
  );
}

function Skills() {
  const ref = useReveal();

  return (
    <section className="section reveal" id="skills" ref={ref}>
      <h2 className="section-title">
        <span className="section-number">02</span> Tecnologias
      </h2>
      <p className="section-hint">{'// clique nos cards para virar'}</p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
