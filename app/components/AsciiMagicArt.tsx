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
      stop = player.play(artRef.current, piece, {
        speed: 0.72,
        maxFps: 24,
        look: { mono: '#cef549' },
      });
    });

    return () => {
      active = false;
      stop?.();
    };
  }, []);

  return (
    <figure className="ascii-magic" data-reveal>
      <div className="ascii-magic-header">
        <span>rewas / building-in-public</span>
        <span aria-hidden="true">● ● ●</span>
      </div>
      <div className="ascii-magic-stage">
        <pre ref={artRef} aria-label="Animated ASCII Git branch diagram">Loading commit graph…</pre>
      </div>
      <figcaption>Live ASCII artwork powered by ASCII Magic Art · motion respects your system preference</figcaption>
    </figure>
  );
}
