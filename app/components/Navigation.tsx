'use client';

import { useState } from 'react';

const links = [
  { label: './work', href: '#work' },
  { label: './skills', href: '#skills' },
  { label: './journey', href: '#journey' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-nav">
        <a className="nav-mark" href="#top" aria-label="Rewas Khatri home"><span aria-hidden="true">●</span> RK/26</a>
        <nav className="desktop-links" aria-label="Primary navigation">
          {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
          <a className="nav-cta" href="mailto:rewaskhatri02@gmail.com">email ↗</a>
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
          <a href="mailto:rewaskhatri02@gmail.com" style={{ '--delay': '180ms' } as React.CSSProperties}>Contact</a>
        </nav>
      </div>
    </>
  );
}
