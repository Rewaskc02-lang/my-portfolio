import Image from 'next/image';
import { AsciiMagicArt } from './components/AsciiMagicArt';
import { Navigation } from './components/Navigation';
import { RevealText } from './components/RevealText';

const projects = [
  {
    index: 'A',
    title: 'Antix',
    kind: 'Independent · Systems engineering',
    role: 'Security first agent infrastructure',
    description: 'An encrypted bridge for controlling local coding agents from any device. The system uses an outbound only desktop worker, a blind relay, explicit approvals, recovery flows, and a mobile control surface.',
    evidence: ['TypeScript', 'End to end encryption', 'Protocol design', 'PWA'],
    href: 'https://github.com/Rewaskc02-lang/Antix',
  },
  {
    index: 'B',
    title: 'Signalpost',
    kind: 'Independent · Python engineering',
    role: 'Registry intelligence agent',
    description: 'An asynchronous Python pipeline that validates Norwegian company records, reconciles official data, tracks changes in SQLite, and produces evidence backed summaries with strict anti hallucination checks.',
    evidence: ['Python', 'AsyncIO', 'Validation', '80 offline tests'],
    href: 'https://github.com/Rewaskc02-lang/Signal_post',
  },
  {
    index: 'C',
    title: 'CartOrchestrator',
    kind: 'Independent · Applied AI',
    role: 'Guarded AI commerce system',
    description: 'A commerce agent where the model proposes tool calls while the server owns prices, inventory, payments, rate limits, and audit logs. Razorpay webhooks are verified and order changes stay deterministic.',
    evidence: ['Node.js', 'MongoDB', 'Gemini tools', 'WebSockets'],
    href: 'https://github.com/Rewaskc02-lang/CartOrchestrator',
  },
  {
    index: 'D',
    title: 'AutoCare Pro',
    kind: 'Independent · Full stack system',
    role: 'Fleet service management',
    description: 'A role aware vehicle maintenance platform with secure cookie sessions, owner scoped data, work order approval, itemised invoices, service history, and preventative maintenance tracking.',
    evidence: ['Node.js', 'Express', 'MongoDB', 'JWT and RBAC'],
    href: 'https://github.com/Rewaskc02-lang/Vehicle_Service',
  },
  {
    index: 'E',
    title: 'PDF RAG Lab',
    kind: 'Independent · Retrieval engineering',
    role: 'Grounded document assistant',
    description: 'A multi file retrieval pipeline with PDF extraction, overlapping chunks, ChromaDB vectors, cross encoder reranking, Gemini answers, and retrieval evaluation through Hit Rate at K and MRR.',
    evidence: ['Python', 'ChromaDB', 'Reranking', 'Evaluation'],
    href: 'https://github.com/Rewaskc02-lang/pdf-rag-project-3',
  },
];

const contributions = [
  ['CNCF krkn', 'Kubernetes chaos testing', 'Corrected disruption calculations so exact kill counts remain valid under exclusion label filtering.'],
  ['Rocket.Chat', 'Security and TypeScript', 'Hardened a deserialisation utility against prototype pollution while preserving valid zero and empty string values.'],
  ['DeepChem', 'Scientific ML and Python', 'Fixed an unexpected assertion during random group split cross validation.'],
  ['GreedyBear', 'Cybersecurity and Django', 'Prevented a session timestamp regression while threat intelligence honeypot sessions are merged.'],
  ['Accord Project', 'Smart legal contracts and React', 'Added resilient exception handling and safe fallback state for corrupted shared URLs.'],
];

const strengths = [
  { title: 'Backend systems', detail: 'Node.js, Express, REST APIs, WebSockets, MongoDB, PostgreSQL, authentication, and role based access.' },
  { title: 'Applied AI', detail: 'Tool calling, grounded retrieval, validation gates, cross encoder reranking, and deterministic fallbacks.' },
  { title: 'Reliable Python', detail: 'AsyncIO pipelines, structured data processing, SQLite history, NumPy, pandas, and scikit learn.' },
  { title: 'Engineering practice', detail: 'Git, automated tests, threat modeling, API contracts, error handling, and deployment workflows.' },
];

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow caption-1"><span /> Software engineering student · Ghaziabad, India</p>
            <h1 className="heading-1">Systems that hold up after demos.</h1>
            <p className="hero-lede body-2">I&apos;m Rewas Khatri. I work across secure backends, applied AI, and open source, with a focus on validation, clear boundaries, and software that can explain what it did.</p>
            <div className="hero-actions">
              <a className="primary-button button-md" href="mailto:rewaskhatri02@gmail.com">Start a conversation</a>
              <a className="text-link button-md" href="/Rewas_Khatri_Resume.pdf" download>Download résumé</a>
            </div>
            <p className="proof-line caption-2">8 upstream pull requests across 5 open source organisations · 200+ DSA problems solved</p>
          </div>

          <figure
            className="profile-portrait"
            data-reveal
            tabIndex={0}
            aria-label="Split photo and ASCII portrait of Rewas Khatri. Hover, focus, or tap to expand the ASCII version."
          >
            <div className="portrait-photo">
              <Image
                src="/rewas-professional.png"
                alt="Professional portrait of Rewas Khatri"
                width={1254}
                height={1254}
                loading="eager"
                sizes="(max-width: 896px) 100vw, 42vw"
              />
            </div>
            <div className="profile-ascii-art">
              <Image
                src="/rewas-ascii.png"
                alt="High-contrast ASCII portrait of Rewas Khatri"
                width={1024}
                height={1024}
                sizes="(max-width: 896px) 100vw, 42vw"
                unoptimized
              />
            </div>
            <div className="portrait-mode caption-3" aria-hidden="true">PHOTO / ASCII</div>
            <figcaption className="caption-3">One portrait, two render modes</figcaption>
          </figure>
        </section>

        <section className="ascii-interlude" aria-label="Animated development artwork">
          <div className="ascii-interlude-copy" data-reveal>
            <p className="eyebrow caption-1">How the work grows</p>
            <h2 className="heading-3">Small commits. Clear branches. Better systems.</h2>
            <p className="body-3">A live commit graph drawn one character at a time—because the process matters as much as the polished result.</p>
          </div>
          <AsciiMagicArt />
        </section>

        <section className="project-section" id="work">
          <header className="section-header" data-reveal>
            <p className="eyebrow caption-1">Selected work</p>
            <h2 className="heading-2">Five projects that show how I think.</h2>
          </header>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.title} data-reveal>
                <div className="project-index caption-3">{project.index}</div>
                <div className="project-main">
                  <p className="project-kind caption-3">{project.kind}</p>
                  <p className="project-role caption-1">{project.role}</p>
                  <h3 className="heading-3">{project.title}</h3>
                  <p className="body-3">{project.description}</p>
                  <ul className="project-tags" aria-label={`${project.title} technologies`}>
                    {project.evidence.map((item) => <li className="caption-4" key={item}>{item}</li>)}
                  </ul>
                </div>
                <a className="project-link button-md" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>View repository</a>
              </article>
            ))}
          </div>
        </section>

        <section className="pixel-break" aria-label="Pixel avatar of Rewas Khatri">
          <div className="pixel-copy" data-reveal>
            <p className="pixel-kicker">PLAYER 01</p>
            <h2 className="heading-3">Curious by default.<br />Persistent by practice.</h2>
            <p className="body-3">Currently exploring secure agent systems, retrieval quality, and open-source engineering.</p>
          </div>
          <figure className="pixel-avatar" data-reveal>
            <Image src="/rewas-pixel-avatar.png" alt="16-bit game avatar of Rewas Khatri holding a laptop" width={1024} height={1536} />
            <figcaption>REWAS · LVL 01 · BUILDING</figcaption>
          </figure>
        </section>

        <section className="statement-section" aria-label="Engineering philosophy">
          <div className="avatar-note" data-reveal>
            <Image src="/rewas-ascii.png" alt="ASCII avatar of Rewas Khatri" width={1024} height={1024} />
            <div><span className="title-2">Rewas Khatri</span><span className="caption-2">Learning in public. Building with intent.</span></div>
          </div>
          <RevealText text="Good software is not the longest feature list. It is the smallest set of decisions that keeps working under pressure." />
        </section>

        <section className="skills-section" id="skills">
          <header className="section-header" data-reveal>
            <p className="eyebrow caption-1">Evidence based skills</p>
            <h2 className="heading-2">What the repositories actually show.</h2>
            <p className="section-intro body-3">I am still learning. These are the areas where my work already has concrete depth, not a checklist of every tool I have tried.</p>
          </header>
          <div className="strength-grid">
            {strengths.map((strength) => (
              <article className="strength" key={strength.title} data-reveal>
                <h3 className="title-1">{strength.title}</h3>
                <p className="body-3">{strength.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mountain-section" aria-label="Personal portrait in the mountains">
          <figure data-reveal>
            <Image src="/rewas-mountains.png" alt="Rewas Khatri looking across a mountain landscape" width={1200} height={1600} sizes="100vw" />
            <figcaption><span>Outside the editor</span><span>Sukna · curiosity travels</span></figcaption>
          </figure>
          <p className="mountain-note heading-3" data-reveal>Good engineering starts with paying attention—to systems, to people, and to the world outside the screen.</p>
        </section>

        <section className="journey-section" id="journey">
          <header className="section-header" data-reveal>
            <p className="eyebrow caption-1">Journey</p>
            <h2 className="heading-2">School foundations to production minded builds.</h2>
          </header>
          <ol className="timeline">
            <li data-reveal>
              <p className="timeline-year caption-1">2023</p>
              <div><h3 className="title-1">Army Public School, Sukna</h3><p className="body-3">Completed Class X under CBSE with 86.8%.</p></div>
            </li>
            <li data-reveal>
              <p className="timeline-year caption-1">2025</p>
              <div><h3 className="title-1">Army Public School, Sukna</h3><p className="body-3">Completed Class XII under CBSE with 86.4% and cleared the NDA written examination.</p></div>
            </li>
            <li data-reveal>
              <p className="timeline-year caption-1">2025 — 2029</p>
              <div><h3 className="title-1">Mirai School of Technology</h3><p className="body-3">B.Tech in Computer Science and Engineering, specialising in AI and ML. Current CGPA: 8.8 out of 10.</p></div>
            </li>
            <li data-reveal>
              <p className="timeline-year caption-1">Now</p>
              <div><h3 className="title-1">Open source and independent systems</h3><p className="body-3">Contributing fixes across cloud native, security, scientific ML, and smart contract projects while building full stack and agentic systems.</p></div>
            </li>
          </ol>
        </section>

        <section className="contributions-section" aria-labelledby="contributions-title">
          <header className="section-header" data-reveal>
            <p className="eyebrow caption-1">Open source</p>
            <h2 className="heading-2" id="contributions-title">Contributing inside established teams.</h2>
            <p className="section-intro body-3">These patches were made in shared open source codebases, where the work has to respect an existing architecture, review process, and contributor community.</p>
          </header>
          <div className="contribution-list">
            {contributions.map(([name, area, detail]) => (
              <article className="contribution" key={name} data-reveal>
                <div><h3 className="title-1">{name}</h3><p className="caption-1">{area}</p></div>
                <p className="body-3">{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy" data-reveal>
            <p className="eyebrow caption-1">Build something serious</p>
            <h2 className="heading-2">I&apos;m looking for strong problems, honest feedback, and teams that care about the details.</h2>
            <div className="contact-actions">
              <a className="primary-button button-lg" href="mailto:rewaskhatri02@gmail.com">Email Rewas</a>
              <a className="text-link button-md" href="tel:+919635053235">Call Rewas</a>
            </div>
          </div>
          <div className="contact-links" data-reveal>
            <a href="https://github.com/Rewaskc02-lang" target="_blank" rel="noreferrer"><span className="title-2">GitHub</span><span className="caption-2">Code and current work</span></a>
            <a href="https://www.linkedin.com/in/rewas-khatri-5ab924380/" target="_blank" rel="noreferrer"><span className="title-2">LinkedIn</span><span className="caption-2">Profile and updates</span></a>
            <a href="/Rewas_Khatri_Resume.pdf" target="_blank"><span className="title-2">Résumé</span><span className="caption-2">Education and experience</span></a>
            <a href="tel:+919635053235"><span className="title-2">+91 96350 53235</span><span className="caption-2">Phone</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p className="footer-wordmark">REWAS<br />KHATRI</p>
        <p className="footer-tagline">Secure backends, applied AI, and open-source work—built with evidence.</p>
        <div className="footer-links"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="#top">Back to top</a></div>
        <p className="footer-meta">© 2026 · Ghaziabad, India</p>
      </footer>
    </>
  );
}
