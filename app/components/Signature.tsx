'use client';

import { useEffect, useRef } from 'react';

export function Signature() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let active = true;
    let dispose: (() => void) | undefined;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    async function start() {
      if (!element || !motion.matches || !element.getContext('webgl2', { alpha: true, antialias: true })) return;
      const { renderSignature } = await import('./renderSignature');
      if (active && motion.matches && !dispose) dispose = renderSignature(element);
    }
    function update() {
      dispose?.();
      dispose = undefined;
      start().catch(() => { /* The static mark stays visible without WebGL. */ });
    }
    update();
    motion.addEventListener('change', update);
    return () => {
      active = false;
      motion.removeEventListener('change', update);
      dispose?.();
    };
  }, []);

  return <span className="signature" aria-hidden="true"><canvas ref={canvas} /></span>;
}
