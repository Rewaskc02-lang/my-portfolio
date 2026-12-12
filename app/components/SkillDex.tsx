'use client';

import Image from 'next/image';
import { useState } from 'react';

const skills = [
  { name: 'Secure APIs', proof: 'Role-based permissions and owner-scoped records in AutoCare Pro.', href: '#autocare', project: 'AutoCare Pro' },
  { name: 'Async Python', proof: 'Concurrent registry lookups and change history in SQLite.', href: '#signalpost', project: 'Signalpost' },
  { name: 'Retrieval', proof: 'Document chunking, cross-encoder reranking, and retrieval evaluation.', href: '#rag-lab', project: 'PDF RAG Lab' },
  { name: 'Agent Tools', proof: 'Tool calls that go through server-side checks before orders change.', href: '#cartorchestrator', project: 'CartOrchestrator' },
  { name: 'WebSockets', proof: 'Live updates between the shopping assistant and server.', href: '#cartorchestrator', project: 'CartOrchestrator' },
  { name: 'Open Source', proof: 'Fixes and documentation submitted to upstream projects.', href: '#open-source', project: 'Pull requests' },
] as const;

export function SkillDex() {
  const [active, setActive] = useState(0);
  const skill = skills[active];

  return (
    <section className="skilldex" id="skills" aria-labelledby="skilldex-title">
      <div className="skilldex-copy">
        <h2 className="heading-2" id="skilldex-title">SkillDex</h2>
        <p className="body-3">Select an orb to see where I put that skill to work.</p>
      </div>

      <div className="skilldex-evidence">
        <div className="skilldex-readout" aria-live="polite">
          <h3>{skill.name}</h3>
          <p className="body-3">{skill.proof}</p>
        </div>
        <a className="inline-link" href={skill.href}>{skill.project} <span aria-hidden="true">↗</span></a>
      </div>

      <div className="skilldex-stage" id="skilldex">
        <div className="skilldex-arc" aria-hidden="true" />
        <Image
          className="skilldex-avatar"
          src="/rewas-skilldex-avatar-v2.png"
          alt="Pixel-art avatar of Rewas throwing a skill capture orb"
          width={1216}
          height={1293}
          sizes="(max-width: 576px) 64vw, (max-width: 780px) 400px, 50vw"
        />
        <div className="skill-orbits" aria-label="Technical skills">
          {skills.map((skill, index) => (
            <button
              className={`skill-orb skill-orb-${index}${active === index ? ' is-active' : ''}`}
              data-skill-orb
              key={skill.name}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span className="orb-shell" aria-hidden="true"><span /></span>
              <span className="orb-label caption-3">{skill.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
