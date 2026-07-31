import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* LOGO */}
      <div className="logo-wrapper">
        <div className="inner">
          <a href="#top" aria-label="Aashish Mishra — Home" onClick={(e) => handleNavClick(e, 'top')}>
            <img src="https://framerusercontent.com/images/VMcS7YYTM5PXfXvlHc9u3hSCMM.svg" alt="" />
          </a>
        </div>
      </div>

      {/* BURGER */}
      <div className="burger-wrapper">
        <div className="inner">
          <button
            className={`burger-btn ${menuOpen ? 'open' : ''}`}
            id="burger-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>

      {/* MENU PANEL */}
      <div className={`menu-panel ${menuOpen ? 'open' : ''}`} id="menu-panel">
        <nav>
          <a href="#work" onClick={(e) => handleNavClick(e, 'work')}>
            Work
          </a>
          <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>
            About
          </a>
          <a href="#credentials" onClick={(e) => handleNavClick(e, 'credentials')}>
            Credentials
          </a>
        </nav>
        <div className="menu-contact">
          <a href="mailto:focused.aashish@gmail.com" className="menu-email">
            focused.aashish@gmail.com
          </a>
          <div className="menu-socials">
            <a
              href="https://github.com/focused-asshu"
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aashish-mishra-249820415/"
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              type="button"
            >
              Resume
            </button>
          </div>
        </div>
        <div style={{ marginTop: '32px' }}>
          <a href="mailto:focused.aashish@gmail.com" className="menu-cta-btn">
            <span className="menu-cta-bg"></span>
            <span className="menu-cta-text">Contact me</span>
            <span className="menu-cta-circle">
              <svg width="14" height="14" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M5 13L13 5M13 5H6M13 5V12"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </>
  );
};
