import Image from 'next/image';
import { ContactFooter } from './components/ContactFooter';
import { Navigation } from './components/Navigation';
import { ProfilePortrait } from './components/ProfilePortrait';
import { SkillDex } from './components/SkillDex';
import { SmoothScroll } from './components/SmoothScroll';
import { Projects } from './components/Projects';
import { Signature } from './components/Signature';

const contributions = [
  ['Headlamp', 'Kubernetes and React', 'Handled pods with missing status in resource maps.', 'https://github.com/kubernetes-sigs/headlamp/pull/9129', 'Merged'],
  ['CNCF krkn', 'Kubernetes chaos testing', 'Kept disruption counts accurate when label filters exclude pods.', 'https://github.com/krkn-chaos/krkn/pull/1616', 'Merged'],
  ['Rocket.Chat', 'TypeScript', 'Improved input handling while preserving valid zero and empty-string values.', 'https://github.com/RocketChat/Rocket.Chat/pull/42288'],
  ['DeepChem', 'Scientific ML and Python', 'Addressed an assertion failure in grouped cross-validation.', 'https://github.com/deepchem/deepchem/pull/5141'],
  ['GreedyBear', 'Django', 'Fixed a timestamp regression when merging sessions.', 'https://github.com/GreedyBear-Project/GreedyBear/pull/1641', 'Merged'],
  ['Accord Project', 'React', 'Proposed a safe fallback and clear feedback for broken share links.', 'https://github.com/accordproject/template-playground/pull/1001'],
];

export default function Home() {
  return (
    <SmoothScroll>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="hero-role">Computer science student <span aria-hidden="true">/</span> India</p>
            <h1 className="hero-name">Rewas<br />Khatri<Signature /></h1>
            <p className="hero-lede">I build backends and AI tools that help people compare quotes, search documents and run coding agents securely.</p>
            <div className="hero-actions">
              <a className="primary-button button-md" href="#work">View projects <span aria-hidden="true">↓</span></a>
              <a className="inline-link" href="/Rewas_Khatri_Resume.pdf" download>Download résumé</a>
            </div>
          </div>

          <div className="hero-portrait">
            <ProfilePortrait />
          </div>
        </section>

        <Projects />

        <section className="source-band page-width" id="open-source" aria-labelledby="contributions-title">
          <header>
            <h2 className="heading-2" id="contributions-title">Open source</h2>
            <p className="body-3">I contribute fixes to tools for Kubernetes, machine learning and developer collaboration.</p>
            <a className="inline-link" href="https://github.com/pulls?q=is%3Apr+author%3ARewaskc02-lang+is%3Apublic" target="_blank" rel="noreferrer">Browse pull requests <span aria-hidden="true">↗</span></a>
          </header>
          <ul className="contribution-list">
            {contributions.map(([name, area, detail, href, status]) => (
              <li className="contribution" key={name}>
                <div>
                  <h3><a href={href} target="_blank" rel="noreferrer" aria-label={`${name} pull request`}>{name} <span aria-hidden="true">↗</span></a></h3>
                  <p className="contribution-area">{area}{status && <span className="merged"> · {status}</span>}</p>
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
