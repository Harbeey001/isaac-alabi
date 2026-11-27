import { useEffect, useState } from 'react';

const links = [
  ['Projects', 'work'],
  ['Services', 'services'],
  ['Process', 'process'],
  ['About', 'about'],
  ['Contact', 'contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a className="brand" href="#home" aria-label="Adeyemi Okafor home">A<span>O</span></a>
          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {links.map(([label, id]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <a href="#contact" className="nav-cta">Start a project <span>↗</span></a>
          <button
            className={`burger ${open ? 'open' : ''}`}
            onClick={() => setOpen(value => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu-head"><span>Navigation</span><span>ISAAC / 2026</span></div>
        {links.map(([label, id], index) => (
          <a key={id} href={`#${id}`} onClick={closeMenu} style={{ transitionDelay: `${index * 50}ms` }}>
            <span>{label}</span><small>{String(index + 1).padStart(2, '0')}</small>
          </a>
        ))}
      </div>
    </>
  );
}
