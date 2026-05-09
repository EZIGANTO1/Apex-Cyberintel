import { useState, useEffect } from 'react';
import '../Styles/HeaderStyles.css';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Who We Help', href: '#who-we-help' },
  { label: 'Why Apex', href: '#why-apex' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header>
      <nav
        className={`nav${scrolled ? ' nav--scrolled' : ''}`}
        role="navigation"
        aria-label="Primary navigation"
      >
        <div className="container">
          <div className="nav__inner">
            <a href="#" className="nav__logo" aria-label="Apex CyberIntel Firm home">
              <img
                src="/logo.jpg"
                alt="Apex CyberIntel Firm — Build. Secure. Control."
                className="nav__logo-img"
              />
            </a>

            <div className="nav__links" role="list">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} role="listitem">
                  {link.label}
                </a>
              ))}
            </div>

            <a href="#contact" className="nav__cta nav__cta--desktop">
              Get Health Check
            </a>

            <button
              className="nav__menu-toggle"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              <span className={mobileOpen ? 'open-1' : ''} />
              <span className={mobileOpen ? 'open-2' : ''} />
              <span className={mobileOpen ? 'open-3' : ''} />
            </button>
          </div>

          <nav
            id="mobile-nav"
            className={`nav__mobile${mobileOpen ? ' nav__mobile--open' : ''}`}
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMobile}>
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary nav__mobile-cta" onClick={closeMobile}>
              Get Health Check
            </a>
          </nav>
        </div>
      </nav>
    </header>
  );
}
