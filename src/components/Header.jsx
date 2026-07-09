import React, { useEffect, useState } from 'react';
import { navItems } from '../data/portfolio.js';

export default function Header() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateHeader = () => setIsVisible(window.scrollY > window.innerHeight * 0.55);

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  return (
    <header className={`site-header${isVisible ? ' is-visible' : ''}`}>
      <a className="brand" href="#hero" aria-label="Back to top">
        <span className="brand-mark">N</span>
        <span>Nova Chen</span>
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
