import { useState } from 'react';
import { profile } from '../data';
import useReveal from './useReveal';

function Contact() {
  const ref = useReveal();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="section reveal contact" id="contato" ref={ref}>
      <h2 className="section-title">
        <span className="section-number">04</span> Vamos conversar?
      </h2>

      <p className="contact-text">
        Estou em busca da minha primeira oportunidade como desenvolvedor.
        <br />
        Se o meu perfil fez sentido pra você, me chama!
      </p>

      <button className={`btn btn-copy ${copied ? 'is-copied' : ''}`} onClick={copyEmail}>
        {copied ? '✓ E-mail copiado!' : profile.email}
      </button>

      <div className="contact-links">
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn">
          GitHub ↗
        </a>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          Enviar e-mail ↗
        </a>
        {profile.linkedin && (
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">
            LinkedIn ↗
          </a>
        )}
      </div>
    </section>
  );
}

export default Contact;
