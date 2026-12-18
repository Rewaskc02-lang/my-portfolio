'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

type Slide = { id: string; title: string; href: string };

export function ProjectDeck({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const start = useRef(0);
  const swipe = useRef(false);
  const count = slides.length;
  const current = slides[active];
  function step(delta: number) {
    setActive(index => (index + delta + count) % count);
  }

  return (
    <section className="deck" aria-label="Interactive project gallery" aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}>
      <div className="deck-stage"
        onTouchStart={event => { start.current = event.touches[0].clientX; swipe.current = false; }}
        onTouchEnd={event => {
          const distance = start.current - event.changedTouches[0].clientX;
          swipe.current = Math.abs(distance) > 36;
          if (swipe.current) step(Math.sign(distance));
        }}
        onClickCapture={event => {
          if (swipe.current && event.detail) {
            event.preventDefault();
            event.stopPropagation();
            swipe.current = false;
          }
        }}>
        <div className="deck-track">
          {slides.map(({ title, id }, i) => {
            const offset = (i - active + count + Math.floor(count / 2)) % count - Math.floor(count / 2);
            return (
              <button type="button" key={id} data-offset={offset} className="deck-slide"
                aria-hidden={offset !== 0} tabIndex={offset === 0 ? 0 : -1}
                aria-label={offset ? 'Show ' + title : 'See details for ' + title}
                onClick={() => {
                  if (offset) setActive(i);
                  else document.getElementById(id)?.scrollIntoView();
                }}>
                <Image src={'/projects/' + id + '.webp'} width={1440} height={960} alt="" unoptimized draggable={false} />
              </button>
            );
          })}
        </div>
      </div>
      <div className="deck-bar">
        <div className="deck-controls">
          <button type="button" aria-label="Previous project" onClick={() => step(-1)}>←</button>
          <button type="button" aria-label="Next project" onClick={() => step(1)}>→</button>
        </div>
        <div className="deck-caption" aria-live="polite" aria-atomic="true">
          <span>{String(active + 1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span>
          <strong>{current.title}</strong>
        </div>
        <a className="inline-link" href={current.href} target="_blank" rel="noreferrer">Launch demo ↗</a>
      </div>
    </section>
  );
}
