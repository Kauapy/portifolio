import { useEffect, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import useReveal from './components/useReveal';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const footerRef = useReveal();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="app">
      <Navbar theme={theme} onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="footer reveal" ref={footerRef}>
        <p>
          Feito por <strong>Kauã Miranda</strong> com React — {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;
