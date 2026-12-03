'use client';

import { useState } from 'react';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-nav">
        <a className="nav-mark" href="#top" aria-label="Rewas Khatri home">RK</a>
        <nav className="desktop-links" aria-label="Primary navigation">
          {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
          <a className="nav-cta" href="mailto:rewaskhatri02@email.com">Contact</a>
        </nav>
        <button
          className={`menu-button ${open ? 'is-open' : ''}`}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </header>
      <div className={`mobile-panel ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {links.map((link, index) => (
            <a href={link.href} key={link.href} style={{ '--delay': `${index * 60}ms` } as React.CSSProperties} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
          <a href="mailto:rewaskhatri02@email.com" style={{ '--delay': '180ms' } as React.CSSProperties}>Contact</a>
        </nav>
      </div>
    </>
  );
}
