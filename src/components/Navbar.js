import { useState } from 'react';
import { profile } from '../data';

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#skills', label: 'Tecnologias' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#contato', label: 'Contato' },
];

function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#topo" className="navbar-logo">
        KM<span className="logo-dot">.</span>
      </a>

      <button
        className="navbar-hamburger"
        aria-label="Abrir menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? '✕' : '☰'}
      </button>

      <div className={`navbar-links ${open ? 'is-open' : ''}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} className="navbar-link" onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href={profile.github} target="_blank" rel="noreferrer" className="navbar-link navbar-github">
          GitHub ↗
        </a>
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Alternar tema"
          title="Alternar tema claro/escuro"
        >
          {theme === 'light' ? '☾' : '☀'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
