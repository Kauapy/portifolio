import { useRef, useState } from 'react';
import { projects, projectFilters } from '../data';
import useReveal from './useReveal';

function ProjectCard({ project }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${y * -8}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = '';
  };

  const isPrivate = !project.url;
  const Wrapper = isPrivate ? 'div' : 'a';
  const linkProps = isPrivate ? {} : { href: project.url, target: '_blank', rel: 'noreferrer' };

  return (
    <Wrapper
      {...linkProps}
      className={`project-card ${isPrivate ? 'project-card--private' : ''}`}
      ref={cardRef}
      style={{ '--accent': project.accent }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-topbar">
        <span className="project-dot" />
        <span className="project-dot" />
        <span className="project-dot" />
        {isPrivate && <span className="project-badge">COMERCIAL</span>}
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-footer">
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>
        <span className="project-link">{isPrivate ? '🔒 código privado' : 'ver código ↗'}</span>
      </div>
    </Wrapper>
  );
}

function Projects() {
  const ref = useReveal();
  const [active, setActive] = useState('Todos');

  const visible =
    active === 'Todos' ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <section className="section reveal" id="projetos" ref={ref}>
      <h2 className="section-title">
        <span className="section-number">03</span> Projetos
      </h2>

      <div className="project-filters" role="group" aria-label="Filtrar projetos">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${active === filter ? 'is-active' : ''}`}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="projects-empty">Nenhum projeto com essa tag (ainda!).</p>
      )}
    </section>
  );
}

export default Projects;
