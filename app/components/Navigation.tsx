const links = [
  { label: 'Work', href: '#work' },
  { label: 'Open source', href: '#open-source' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#journey' },
];

export function Navigation() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-masthead page-width">
        <a className="masthead-mark" href="#top" aria-label="RK. Rewas Khatri home">RK<span>.</span></a>
        <nav className="masthead-links" aria-label="Primary navigation">
          {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
        <a className="masthead-contact inline-link" href="#contact">Contact <span aria-hidden="true">↘</span></a>
      </header>
    </>
  );
}
