import Image from 'next/image';
import { ContactFooter } from './components/ContactFooter';
import { Navigation } from './components/Navigation';
import { ProfilePortrait } from './components/ProfilePortrait';
import { SkillDex } from './components/SkillDex';
import { SmoothScroll } from './components/SmoothScroll';

const projects = [
  {
    id: 'antix',
    title: 'Antix',
    kind: 'Agent infrastructure',
    role: 'Control a local coding agent from your phone.',
    description: 'I designed an encrypted bridge with an outbound-only desktop worker, a relay that cannot read message contents, and explicit approval for sensitive actions.',
    evidence: ['TypeScript', 'Encrypted messaging', 'PWA'],
    href: null,
  },
  {
    id: 'signalpost',
    title: 'Signalpost',
    kind: 'Data engineering',
    role: 'Track changes in Norwegian company records.',
    description: 'An asynchronous pipeline checks official records, saves change history to SQLite, and validates summaries against the source data.',
    evidence: ['Python', 'AsyncIO', 'SQLite'],
    href: 'https://github.com/Rewaskc02-lang/Signal_post',
  },
  {
    id: 'cartorchestrator',
    title: 'CartOrchestrator',
    kind: 'Applied AI',
    role: 'An AI shopping assistant with server-side controls.',
    description: 'The model proposes actions and the server checks prices, stock, and payments before changing an order. Razorpay webhooks are verified server-side.',
    evidence: ['Node.js', 'MongoDB', 'Gemini', 'WebSockets'],
    href: 'https://github.com/Rewaskc02-lang/CartOrchestrator',
  },
  {
    id: 'autocare',
    title: 'AutoCare Pro',
    kind: 'Full-stack engineering',
    role: 'Manage vehicle service from work order to invoice.',
    description: 'A maintenance platform with role-based access, work-order approvals, owner-scoped service records, and itemised invoices.',
    evidence: ['Express', 'MongoDB', 'JWT'],
    href: 'https://github.com/Rewaskc02-lang/Vehicle_Service',
  },
  {
    id: 'rag-lab',
    title: 'PDF RAG Lab',
    kind: 'Retrieval engineering',
    role: 'Ask questions across a collection of PDFs.',
    description: 'A retrieval pipeline that extracts, indexes, and reranks passages before answering with Gemini. Retrieval quality is measured with Hit Rate at K and MRR.',
    evidence: ['Python', 'ChromaDB', 'Cross-encoder reranking'],
    href: 'https://github.com/Rewaskc02-lang/pdf-rag-project-3',
  },
  {
    id: 'quoteproof',
    title: 'QuoteProof',
    kind: 'Full-stack procurement',
    role: 'Supplier quote comparison',
    description: 'Compare what two suppliers actually charge after pack sizes, minimum orders, shipping and tax. AI suggests item matches for buyer review, and the comparison preserves the quote rows behind each total.',
    evidence: ['Next.js', 'TypeScript', 'Transformers.js', 'PostgreSQL'],
    href: 'https://github.com/Rewaskc02-lang/quoteproof',
    demo: 'https://quoteproof-eight.vercel.app',
  },
];

const contributions = [
  ['Headlamp', 'Kubernetes and React', 'Handled pods with missing status in resource maps.', 'https://github.com/kubernetes-sigs/headlamp/pull/9129'],
  ['CNCF krkn', 'Kubernetes chaos testing', 'Kept disruption counts accurate when label filters exclude pods.', 'https://github.com/krkn-chaos/krkn/pull/1616'],
  ['Rocket.Chat', 'TypeScript', 'Improved input handling while preserving valid zero and empty-string values.', 'https://github.com/RocketChat/Rocket.Chat/pull/42288'],
  ['DeepChem', 'Scientific ML and Python', 'Addressed an assertion failure in grouped cross-validation.', 'https://github.com/deepchem/deepchem/pull/5141'],
  ['GreedyBear', 'Django', 'Proposed a fix for a timestamp regression when merging sessions.', 'https://github.com/GreedyBear-Project/GreedyBear/pull/1641'],
  ['Accord Project', 'React', 'Proposed a safe fallback and clear feedback for broken share links.', 'https://github.com/accordproject/template-playground/pull/1001'],
];

function ProjectFlow() {
  return (
    <figure className="project-flow">
      <figcaption>How Antix connects</figcaption>
      <ol className="flow-steps">
        <li><span>01</span><div><strong>Phone</strong><small>Send a request</small></div></li>
        <li><span>02</span><div><strong>Blind relay</strong><small>Forward encrypted traffic</small></div></li>
        <li><span>03</span><div><strong>Desktop worker</strong><small>Run the local agent</small></div></li>
      </ol>
    </figure>
  );
}

function Project({ project, featured = false }: { project: typeof projects[number]; featured?: boolean }) {
  const className = featured ? 'project project-featured' : project.demo ? 'project project-with-demo' : 'project';

  return (
    <article className={className} id={project.id}>
      <div className="project-main">
        <p className="project-kind">{project.kind}</p>
        <h3 className="heading-3">{project.title}</h3>
        <p className="project-role">{project.role}</p>
        <p className="project-description">{project.description}</p>
        <ul className="project-tags" aria-label="Technologies">
          {project.evidence.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {project.href && (
          <div className="project-actions">
            {project.demo && (
              <a className="primary-button" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}>
                Open live demo <span aria-hidden="true">↗</span>
              </a>
            )}
            <a className="inline-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
              View source <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
      {featured && <ProjectFlow />}
    </article>
  );
}

export default function Home() {
  return (
    <SmoothScroll>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="hero-role">Computer science student <span aria-hidden="true">/</span> India</p>
            <h1 className="hero-name">Rewas<br />Khatri<span>.</span></h1>
            <p className="hero-lede">I build secure backends and AI systems that check their inputs, show their sources, and keep people in control.</p>
            <div className="hero-actions">
              <a className="primary-button button-md" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="inline-link" href="/Rewas_Khatri_Resume.pdf" download>Download résumé</a>
            </div>
          </div>

          <div className="hero-portrait">
            <ProfilePortrait />
          </div>
        </section>

        <section className="work-band" id="work" aria-labelledby="work-title">
          <div className="page-width">
            <h2 className="heading-2" id="work-title">Selected work</h2>
            <Project project={projects[0]} featured />
            {projects.filter((project) => project.demo).map((project) => <Project key={project.id} project={project} />)}
            <div className="project-index-grid">
              {projects.slice(1).filter((project) => !project.demo).map((project) => <Project key={project.id} project={project} />)}
            </div>
          </div>
        </section>

        <section className="source-band page-width" id="open-source" aria-labelledby="contributions-title">
          <header>
            <h2 className="heading-2" id="contributions-title">Open source</h2>
            <p className="body-3">Selected fixes I submitted to shared codebases.</p>
            <a className="inline-link" href="https://github.com/pulls?q=is%3Apr+author%3ARewaskc02-lang+is%3Apublic" target="_blank" rel="noreferrer">Browse pull requests <span aria-hidden="true">↗</span></a>
          </header>
          <ul className="contribution-list">
            {contributions.map(([name, area, detail, href]) => (
              <li className="contribution" key={name}>
                <div>
                  <h3><a href={href} target="_blank" rel="noreferrer" aria-label={`${name} pull request`}>{name} <span aria-hidden="true">↗</span></a></h3>
                  <p className="contribution-area">{area}</p>
                </div>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <SkillDex />

        <section className="about-band page-width" id="journey" aria-labelledby="journey-title">
          <div className="about-copy">
            <h2 className="heading-2" id="journey-title">About me</h2>
            <p className="body-3">I&apos;m studying computer science and engineering, with a focus on AI and machine learning. Outside class, I explore how to make agent systems easier to test and safer to use.</p>
            <ol className="education-list">
              <li>
                <p className="education-date">2025–2029</p>
                <h3>Mirai School of Technology</h3>
                <p>B.Tech in Computer Science and Engineering · AI &amp; ML</p>
              </li>
              <li>
                <p className="education-date">2023 &amp; 2025</p>
                <h3>Army Public School, Sukna</h3>
                <p>Class X and Class XII · CBSE</p>
              </li>
            </ol>
          </div>
          <figure className="about-photo">
            <Image src="/rewas-mountains.png" alt="Rewas looking across a mountain valley" width={1200} height={1600} sizes="(max-width: 780px) 92vw, 35vw" />
            <figcaption>Outside the editor</figcaption>
            <Image className="about-avatar" src="/rewas-pixel-avatar.png" alt="" width={1024} height={1536} sizes="120px" />
          </figure>
        </section>

      </main>
      <ContactFooter />
    </SmoothScroll>
  );
}
