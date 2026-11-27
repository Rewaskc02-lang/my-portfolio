const projects = [
  { number: '01', title: 'Atlas Finance', type: 'Sample project · Product design', description: 'A clearer way for growing teams to understand cash flow and make confident decisions.', className: 'project-card project-card--coral' },
  { number: '02', title: 'Field Notes', type: 'Sample project · Web design', description: 'An editorial home for stories, guides, and good ideas collected in the open.', className: 'project-card project-card--ink' },
  { number: '03', title: 'Local Table', type: 'Sample project · UX strategy', description: 'A friendly discovery experience connecting independent kitchens with their neighbourhoods.', className: 'project-card project-card--lime' },
  { number: '04', title: 'North Studio', type: 'Sample project · Creative direction', description: 'A focused studio site built to make the work—and the thinking behind it—the main event.', className: 'project-card project-card--paper' },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Your Name, back to top">YN<span className="wordmark-dot">.</span></a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a><a href="#about">About</a><a className="nav-contact" href="#contact">Let&apos;s talk ↗</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <p className="availability"><span aria-hidden="true" /> Available for select projects</p>
        <h1>I design digital work that feels <em>clear, useful,</em> and alive.</h1>
        <div className="hero-bottom">
          <p>I&apos;m <strong>Your Name</strong>, a designer and developer turning early ideas into thoughtful websites and products.</p>
          <a className="round-link" href="#work" aria-label="Explore selected work">↓</a>
        </div>
      </section>

      <section className="work" id="work" aria-labelledby="work-title">
        <div className="section-heading"><h2 id="work-title">Selected work</h2><p>2024—26</p></div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className={project.className} key={project.number}>
              <div className="project-art" aria-hidden="true">
                <span className="project-number">{project.number}</span><span className="shape shape-a" /><span className="shape shape-b" /><span className="shape shape-c" />
              </div>
              <div className="project-copy"><p>{project.type}</p><h3>{project.title}</h3><p>{project.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <div className="about-intro"><p className="eyebrow">What I bring</p><h2 id="about-title">Strategy in the head. Craft in the hands.</h2></div>
        <div className="about-copy">
          <p>I care about the whole experience: the idea, the words, the interaction, and the final details. That means fewer handoffs and a result that stays true to the original ambition.</p>
          <div className="services" aria-label="Services"><span>Creative direction</span><span>UI/UX design</span><span>Front-end development</span><span>Brand systems</span></div>
        </div>
      </section>

      <footer id="contact">
        <p className="footer-kicker">Have a project in mind?</p>
        <h2>Let&apos;s make something worth remembering.</h2>
        <a className="email-link" href="mailto:hello@example.com">hello@example.com ↗</a>
        <div className="footer-bottom">
          <p>© 2026 Your Name</p>
          <div><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a></div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
