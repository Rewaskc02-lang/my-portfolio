'use client';

import { useEffect, useRef } from 'react';

export function AsciiMagicArt() {
  const artRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let active = true;

    Promise.all([
      import('ascii-magic-art/pieces/git-branching.js'),
      import('ascii-magic-art/runtime/player.js'),
    ]).then(([piece, player]) => {
      if (!active || !artRef.current) return;
      const mono = getComputedStyle(document.documentElement).getPropertyValue('--color-ascii').trim();
      stop = player.play(artRef.current, piece, {
        speed: 0.72,
        maxFps: 24,
        look: { mono },
      });
    });

    return () => {
      active = false;
      stop?.();
    };
  }, []);

  return (
    <figure className="ascii-magic" data-reveal>
      <div className="ascii-magic-stage">
        <pre ref={artRef} aria-label="Animated ASCII Git branch diagram">Loading commit graph…</pre>
      </div>
      <figcaption>Live commit graph · rendered as ASCII · reduced-motion safe</figcaption>
    </figure>
  );
}
