import { ProjectDeck } from './ProjectDeck';
import { ProjectScreen } from './ProjectScreen';

const demos = [
  {
    id: 'landeddesk', title: 'LandedDesk', repo: 'LandedDesk',
    href: 'https://landeddesk.vercel.app/',
    category: 'Procurement', stack: 'Next.js · TypeScript · Transformers.js',
    description: 'Which supplier actually costs less? LandedDesk compares packs, shipping and tax, then shows what to order. You can review each AI match before exporting the order sheet.',
    alt: 'A cabinet hardware order comparing two suppliers, with ₹160 in savings',
  },
  {
    id: 'reactquest', title: 'ReactQuest', repo: 'reactquest',
    href: 'https://rewaskc02-lang.github.io/reactquest/',
    category: 'Learning', stack: 'React · JavaScript · JSX',
    description: 'Practice for a React exam in three rounds. Answer questions, debug snippets and finish a working booking app in the browser.',
    alt: 'ReactQuest arcade showing the three practice rounds and player progress',
  },
  {
    id: 'repair', title: 'Repair Desk', repo: 'repair-desk-agentic-web',
    href: 'https://rewaskc02-lang.github.io/repair-desk-agentic-web/',
    category: 'Campus services', stack: 'JavaScript · Agentic Web',
    description: 'Find a campus repair session by tool and reserve a spot. The demo uses fictional bookings so you can explore the whole flow.',
    alt: 'Repair sessions for clothing, small electronics and bikes',
  },
  {
    id: 'margin', title: 'Connection Margin', repo: 'connection-margin-genhacks',
    href: '/demos/margin/index.html',
    category: 'Transit', stack: 'JavaScript · Timetable calculations',
    description: 'Check whether a transfer still works after delays, walking time and boarding. Compare the minutes left against a backup departure.',
    alt: 'A transfer with one minute to spare and a later departure available',
  },
  {
    id: 'kookhealth', title: 'KookHealth', repo: 'Kookhealth',
    href: 'https://cookhealth.onrender.com/',
    category: 'Food', stack: 'Node.js · Express',
    description: 'Find recipes from ingredients you already have, save favorites and estimate nutrition from a photo of your meal.',
    alt: 'KookHealth recipe finder with ingredient search and food photo scanning',
    note: 'The first visit may take a minute.',
  },
  {
    id: 'kitledger', title: 'Kit Ledger', repo: 'kit-ledger-syntax-hacks',
    href: 'https://rewaskc02-lang.github.io/kit-ledger-syntax-hacks/',
    category: 'Lab planning', stack: 'JavaScript · CSV',
    description: 'Check how many lab groups can get a complete kit. Enter stock levels and export a list of exactly what to borrow.',
    alt: 'Kit Ledger calculating five complete kits and a shortage of three multimeters',
  },
  {
    id: 'reader', title: 'Reading Window', repo: 'reading-window-code-for-humanity',
    href: '/demos/reader/index.html',
    category: 'Accessibility', stack: 'JavaScript · Keyboard navigation',
    description: 'Read a long document one passage at a time. Adjust text size, spacing and highlighting without sending the text to a server.',
    alt: 'A library notice split into three adjustable passages',
  },
  {
    id: 'recall', title: 'Recall Loop', repo: 'recall-loop-ryze-hacks',
    href: '/demos/recall/index.html',
    category: 'Study tools', stack: 'JavaScript · Local storage',
    description: 'Build a deck of flashcards and test yourself. Missed questions return in the same round, and your cards stay in this browser.',
    alt: 'A practice deck with a revealed answer and two review choices',
  },
  {
    id: 'overlap', title: 'Overlap Desk', repo: 'overlap-desk-merry-shipmas',
    href: 'https://rewaskc02-lang.github.io/overlap-desk-merry-shipmas/',
    category: 'Scheduling', stack: 'JavaScript · Time zones',
    description: 'Find a meeting time across time zones, including overnight shifts. Copy a proposal with the local date and time for each person.',
    alt: 'Overlap Desk meeting planner showing date, duration and availability inputs',
  },
];

const archive = [
  ['signalpost', 'Signalpost', 'Signal_post', 'Track changes in Norwegian company records with asynchronous Python lookups and a SQLite history.'],
  ['cartorchestrator', 'CartOrchestrator', 'CartOrchestrator', 'A Gemini shopping assistant with live cart updates and server checks for stock, prices and payments.'],
  ['autocare', 'AutoCare Pro', 'Vehicle_Service', 'Manage service approvals, vehicle records and invoices with separate access for owners and service centers.'],
  ['rag-lab', 'PDF RAG Lab', 'pdf-rag-project-3', 'Search across PDFs, rerank passages and measure how often the right evidence reaches the answer.'],
];

const github = 'https://github.com/Rewaskc02-lang/';

function Antix() {
  return (
    <article className="antix" id="antix">
      <div>
        <p className="project-kind">Agent infrastructure · Private alpha</p>
        <h3 className="heading-3">Antix</h3>
        <p>I built an encrypted bridge to control a local coding agent from a phone. The relay forwards requests without reading them, and sensitive actions need approval on the device.</p>
      </div>
      <ol aria-label="How Antix connects" className="relay">
        <li>Phone</li>
        <li>Blind relay</li>
        <li>Desktop worker</li>
      </ol>
    </article>
  );
}

export function Projects() {
  return (
    <section className="work-band" id="work" aria-labelledby="work-title">
      <div className="page-width">
        <header className="work-header">
          <h2 className="heading-2" id="work-title">Selected work</h2>
          <a className="inline-link" href={github + '?tab=repositories'} target="_blank" rel="noreferrer">All repositories <span aria-hidden="true">↗</span></a>
        </header>
        <ProjectDeck slides={demos} />
        <div className="showcase">
          {demos.map((demo, index) => (
            <article className="project" key={demo.id} id={demo.id}>
              <ProjectScreen id={demo.id} title={demo.title} alt={demo.alt} />
              <div className="project-copy">
                <p className="project-kind">0{index + 1} / {demo.category}</p>
                <h3 className="heading-3">{demo.title}</h3>
                <p>{demo.description}</p>
                <p className="project-stack">{demo.stack}</p>
                <div className="project-actions">
                  <a className="primary-button" href={demo.href} target="_blank" rel="noreferrer" aria-label={`Live demo of ${demo.title}`}>Live demo <span aria-hidden="true">↗</span></a>
                  <a className="inline-link" href={github + demo.repo} target="_blank" rel="noreferrer" aria-label={`View source for ${demo.title}`}>View source <span aria-hidden="true">↗</span></a>
                </div>
                {demo.note && <small>{demo.note}</small>}
              </div>
            </article>
          ))}
        </div>
        <h3 className="archive-heading">Backend &amp; AI projects</h3>
        <Antix />
        {archive.map(([id, title, repo, description]) => (
          <article className="archive-row" id={id} key={id}>
            <h3>{title}</h3>
            <p>{description}</p>
            <a className="inline-link" href={github + repo} target="_blank" rel="noreferrer" aria-label={`View source for ${title}`}>View source <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
