'use client';

import Image from 'next/image';
import { useState } from 'react';

const skills = [
  { name: 'Secure APIs', proof: 'Authentication, RBAC, validation, audit logs' },
  { name: 'Async Python', proof: 'Concurrent pipelines, SQLite history, testing' },
  { name: 'RAG Systems', proof: 'Chunking, reranking, grounding, evaluation' },
  { name: 'Agent Tools', proof: 'Guarded tool calls and deterministic fallbacks' },
  { name: 'WebSockets', proof: 'Real-time state with server-owned boundaries' },
  { name: 'Open Source', proof: 'Reviewed patches across five organisations' },
] as const;

export function SkillDex() {
  const [active, setActive] = useState(0);

  return (
    <section className="skilldex" id="skilldex" aria-labelledby="skilldex-title">
      <div className="skilldex-copy" data-reveal>
        <p className="skilldex-code caption-1">SKILLDEX · TECH GO</p>
        <h2 className="heading-2" id="skilldex-title">Catch the skills.<br />Check the evidence.</h2>
        <p className="body-3">A game-inspired map of the technical strengths that appear repeatedly in my real projects. Select an orb to inspect what sits behind the label.</p>
        <div className="skilldex-readout" aria-live="polite">
          <span className="caption-3">ACTIVE SKILL {String(active + 1).padStart(2, '0')}</span>
          <strong className="title-1">{skills[active].name}</strong>
          <p className="body-3">{skills[active].proof}</p>
        </div>
      </div>

      <div className="skilldex-stage" data-reveal>
        <div className="skilldex-arc" aria-hidden="true" />
        <Image
          className="skilldex-avatar"
          src="/rewas-skilldex-avatar-v2.png"
          alt="Pixel-art avatar of Rewas throwing a skill capture orb"
          width={1280}
          height={1280}
          sizes="(max-width: 640px) 92vw, 50vw"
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
