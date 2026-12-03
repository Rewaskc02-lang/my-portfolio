'use client';

import { useEffect, useRef } from 'react';

export function RevealText({ text }: { text: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.classList.add('is-complete');
      return;
    }

    const words = Array.from(element.querySelectorAll<HTMLElement>('span'));
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        words.forEach((word, index) => window.setTimeout(() => word.classList.add('is-active'), index * 42));
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <p className="reveal-statement heading-2" ref={root}>
      {text.split(' ').map((word, index) => <span key={`${word}-${index}`}>{word}{' '}</span>)}
    </p>
  );
}
