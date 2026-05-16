import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const LogoSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="32" height="32">
    <rect width="200" height="200" rx="50" fill="#6B63F0"/>
    <path d="M50 45 H150 Q166 45 166 61 V128 Q166 144 150 144
             H88 L68 170 L68 144 H50 Q34 144 34 128 V61 Q34 45 50 45 Z"
          fill="none" stroke="white" strokeWidth="12"
          strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="82" cy="88" r="8" fill="white"/>
    <circle cx="118" cy="88" r="8" fill="white"/>
    <path d="M72 110 Q100 130 128 110"
          fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/>
  </svg>
);

const NAV_LINKS = [
  { label: 'Inicio', href: '#home' },
  { label: 'Características', href: '#features' },
  { label: 'Productos', href: '#products' },
  { label: 'Precios', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contacto', href: '#contacto' },
];

export default function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Inicio');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

        .nav-link {
          position: relative;
          font-family: 'Outfit', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: #9CA3AF;
          padding: 4px 0;
          transition: color 0.2s;
          text-decoration: none;
          letter-spacing: 0.01em;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1.5px;
          background: linear-gradient(90deg, #6B63F0, #F472B6);
          border-radius: 999px;
          transition: width 0.25s ease;
        }
        .nav-link:hover { color: #fff; }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .nav-link.active { color: #fff; }

        .header-glass {
          background: rgba(10, 10, 26, 0.55);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .header-solid {
          background: #0A0A1A;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .btn-register {
          font-family: 'Outfit', sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          background: linear-gradient(135deg, #6B63F0 0%, #8b5cf6 100%);
          color: #fff;
          padding: 8px 20px;
          border-radius: 10px;
          text-decoration: none;
          transition: opacity 0.2s, transform 0.15s;
          box-shadow: 0 0 0 0 rgba(107,99,240,0);
          position: relative;
          overflow: hidden;
        }
        .btn-register::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #7c75f5 0%, #a78bfa 100%);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .btn-register:hover::before { opacity: 1; }
        .btn-register:active { transform: scale(0.97); }
        .btn-register span { position: relative; z-index: 1; }

        .btn-login {
          font-family: 'Outfit', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: #D1D5DB;
          text-decoration: none;
          transition: color 0.2s;
        }
        .btn-login:hover { color: #fff; }

        /* Mobile menu */
        .mobile-drawer {
          position: fixed;
          top: 60px;
          left: 0; right: 0;
          background: rgba(10,10,26,0.98);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.07);
          z-index: 49;
          padding: 20px 24px 28px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transform: translateY(-8px);
          opacity: 0;
          pointer-events: none;
          transition: transform 0.22s ease, opacity 0.22s ease;
        }
        .mobile-drawer.open {
          transform: translateY(0);
          opacity: 1;
          pointer-events: all;
        }
        .mobile-nav-link {
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 500;
          color: #9CA3AF;
          text-decoration: none;
          padding: 10px 4px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: color 0.2s;
        }
        .mobile-nav-link:last-of-type { border-bottom: none; }
        .mobile-nav-link:hover { color: #fff; }

        .hamburger { cursor: pointer; display: flex; flex-direction: column; gap: 5px; padding: 4px; }
        .hamburger span {
          display: block; width: 22px; height: 2px;
          background: #9CA3AF; border-radius: 2px;
          transition: all 0.25s;
          transform-origin: center;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); background: #fff; }
        .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); background: #fff; }
      `}</style>

      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full h-[60px] flex items-center transition-all duration-300 ${scrolled ? 'header-glass' : 'header-solid'}`}
      >
        <nav className="flex items-center justify-between px-6 md:px-12 w-full max-w-7xl mx-auto">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 no-underline logo-glow">
            <LogoSVG />
            <span className="logo-wordmark">Chatflow</span>
          </a>

          {/* Nav links — desktop */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`nav-link ${active === label ? 'active' : ''}`}
                onClick={() => setActive(label)}
              >
                {label}
              </a>
            ))}
          </div>

          {/* CTA — desktop */}
          <div className="hidden md:flex items-center gap-5">
            <Link to="/login" className="btn-login">Ingresar</Link>
            <Link to="/login" className="btn-register">
              <span>Registrarse gratis</span>
            </Link>
          </div>

          {/* Hamburger — mobile */}
          <button
            className={`md:hidden hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div className={`mobile-drawer md:hidden ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(({ label, href }) => (
          <a key={label} href={href} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <div className="flex flex-col gap-3 pt-4">
          <Link to="/login" className="btn-login text-center py-2" onClick={() => setMenuOpen(false)}>
            Ingresar
          </Link>
          <Link to="/login" className="btn-register text-center" onClick={() => setMenuOpen(false)}>
            <span>Registrarse gratis</span>
          </Link>
        </div>
      </div>
    </>
  );
}
