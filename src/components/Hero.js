import { useEffect, useState } from 'react';
import { profile } from '../data';

function useTypewriter(words, typeSpeed = 70, deleteSpeed = 40, pause = 1800) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }, deleting ? deleteSpeed : typeSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <header className="hero" id="topo">
      <div className="hero-stickers" aria-hidden="true">
        <span className="sticker sticker-yellow">disponível p/ vagas ★</span>
        <span className="sticker sticker-pink">react + ts</span>
        <span className="sticker sticker-green">{profile.handle}</span>
      </div>

      <p className="hero-hello">Olá, eu sou</p>
      <h1 className="hero-name">
        KAUÃ<br />
        <span className="hero-name-outline">MIRANDA</span>
      </h1>

      <p className="hero-role" aria-live="polite">
        <span className="hero-role-text">{role}</span>
        <span className="hero-cursor">▌</span>
      </p>

      <div className="hero-actions">
        <a href="#projetos" className="btn btn-primary">
          Ver projetos ↓
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn">
          GitHub ↗
        </a>
      </div>
    </header>
  );
}

export default Hero;
