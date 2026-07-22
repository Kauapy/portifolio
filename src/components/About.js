import { profile } from '../data';
import useReveal from './useReveal';

function About() {
  const ref = useReveal();

  return (
    <section className="section reveal" id="sobre" ref={ref}>
      <h2 className="section-title">
        <span className="section-number">01</span> Sobre mim
      </h2>

      <div className="about-grid">
        <div className="about-text">
          {profile.bio.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="about-facts">
          {profile.facts.map((fact) => (
            <div key={fact.label} className="fact-card">
              <span className="fact-value">{fact.value}</span>
              <span className="fact-label">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
