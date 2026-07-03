import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#decouvrir', label: 'Découvrir' },
  { href: '#comment', label: 'Comment ça marche' },
  { href: '#vendeurs', label: 'Vendre' },
  { href: '#app', label: 'Application' },
];

function Logo({ footer = false }) {
  return (
    <a href="#" className={`logo${footer ? ' logo--footer' : ''}`}>
      <span className="logo__mark">E</span>
      <span className="logo__text">louma</span>
    </a>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="container header__inner">
        <Logo />
        <nav className={`nav${menuOpen ? ' nav--open' : ''}`} id="nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header__actions">
          <a href="#app" className="btn btn--ghost">
            Télécharger
          </a>
          <a href="#app" className="btn btn--primary">
            Commencer
          </a>
          <button
            type="button"
            className={`menu-toggle${menuOpen ? ' menu-toggle--open' : ''}`}
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
