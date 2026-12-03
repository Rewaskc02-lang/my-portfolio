import Image from 'next/image';
import { Navigation } from './components/Navigation';
import { RevealText } from './components/RevealText';
import { profileAscii } from './profileAscii';

const projects = [
  {
    index: 'A',
    title: 'Antix',
    role: 'Security first agent infrastructure',
    description: 'An encrypted bridge for controlling local coding agents from any device. The system uses an outbound only desktop worker, a blind relay, explicit approvals, recovery flows, and a mobile control surface.',
    evidence: ['TypeScript', 'End to end encryption', 'Protocol design', 'PWA'],
    href: 'https://github.com/Rewaskc02-lang/Antix',
  },
  {
    index: 'B',
    title: 'Signalpost',
    role: 'Registry intelligence agent',
    description: 'An asynchronous Python pipeline that validates Norwegian company records, reconciles official data, tracks changes in SQLite, and produces evidence backed summaries with strict anti hallucination checks.',
    evidence: ['Python', 'AsyncIO', 'Validation', '80 offline tests'],
    href: 'https://github.com/Rewaskc02-lang/Signal_post',
  },
  {
    index: 'C',
    title: 'CartOrchestrator',
    role: 'Guarded AI commerce system',
    description: 'A commerce agent where the model proposes tool calls while the server owns prices, inventory, payments, rate limits, and audit logs. Razorpay webhooks are verified and order changes stay deterministic.',
    evidence: ['Node.js', 'MongoDB', 'Gemini tools', 'WebSockets'],
    href: 'https://github.com/Rewaskc02-lang/CartOrchestrator',
  },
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
            <h1 className="heading-1">I build systems that stay useful when the demo ends.</h1>
            <p className="hero-lede body-2">I&apos;m Rewas Khatri. I work across secure backends, applied AI, and open source, with a focus on validation, clear boundaries, and software that can explain what it did.</p>
            <div className="hero-actions">
              <a className="primary-button button-md" href="mailto:rewaskhatri02@email.com">Start a conversation</a>
              <a className="text-link button-md" href="/Rewas_Khatri_Resume.pdf" download>Download résumé</a>
            </div>
            <p className="proof-line caption-2">8 upstream pull requests across 5 open source organisations · 200+ DSA problems solved</p>
          </div>

          <figure className="ascii-portrait" data-reveal>
            <Image className="portrait-underlay" src="/rewas-studio.png" alt="Studio portrait of Rewas Khatri" width={1200} height={1200} priority />
            <pre aria-hidden="true">{profileAscii}</pre>
            <figcaption className="caption-3">Portrait rendered from source image · ASCII study 01</figcaption>
          </figure>
        </section>

        <section className="project-section" id="work">
          <header className="section-header" data-reveal>
            <p className="eyebrow caption-1">Selected work</p>
            <h2 className="heading-2">Three projects that show how I think.</h2>
          </header>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.title} data-reveal>
                <div className="project-index caption-3">{project.index}</div>
                <div className="project-main">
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

        <section className="statement-section" aria-label="Engineering philosophy">
          <div className="avatar-note" data-reveal>
            <Image src="/rewas-avatar.png" alt="Rewas Khatri" width={512} height={512} />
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

        <section className="open-source" data-reveal>
          <div>
            <p className="eyebrow caption-1">Open source</p>
            <h2 className="heading-3">Small patches, real codebases.</h2>
          </div>
          <p className="body-3">My contributions include Kubernetes chaos testing in CNCF krkn, prototype pollution hardening in Rocket.Chat, cross validation fixes in DeepChem, threat intelligence session fixes in GreedyBear, and resilient state handling in Accord Project.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy" data-reveal>
            <p className="eyebrow caption-1">Build something serious</p>
            <h2 className="heading-2">I&apos;m looking for strong problems, honest feedback, and teams that care about the details.</h2>
            <a className="primary-button button-lg" href="mailto:rewaskhatri02@email.com">Email Rewas</a>
          </div>
          <div className="contact-links" data-reveal>
            <a href="https://github.com/Rewaskc02-lang" target="_blank" rel="noreferrer"><span className="title-2">GitHub</span><span className="caption-2">Code and current work</span></a>
            <a href="https://www.linkedin.com/in/rewas-khatri-5ab924380/" target="_blank" rel="noreferrer"><span className="title-2">LinkedIn</span><span className="caption-2">Profile and updates</span></a>
            <a href="/Rewas_Khatri_Resume.pdf" target="_blank"><span className="title-2">Résumé</span><span className="caption-2">Education and experience</span></a>
          </div>
        </section>
      </main>

      <footer>
        <p className="caption-2">© 2026 Rewas Khatri</p>
        <div><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
