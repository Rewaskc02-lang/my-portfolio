'use client';

import Image from 'next/image';
import { useRef, useState, type PointerEvent } from 'react';

type Props = { id: string; title: string; alt: string };

export function ProjectScreen({ id, title, alt }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const src = '/projects/' + id + '.webp';

  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frame = event.currentTarget;
    const rect = frame.getBoundingClientRect();
    frame.style.setProperty('--yaw', ((event.clientX - rect.left) / rect.width - 0.5) * 19 + 'deg');
    frame.style.setProperty('--pitch', (0.5 - (event.clientY - rect.top) / rect.height) * 19 + 'deg');
  }

  return (
    <>
      <button type="button" className="project-screen" aria-label={`Enlarge ${title} screenshot`} aria-haspopup="dialog"
        onPointerMove={tilt} onPointerLeave={e => {
          e.currentTarget.style.removeProperty('--pitch');
          e.currentTarget.style.removeProperty('--yaw');
        }}
        onClick={() => dialog.current?.showModal()}>
        <Image src={src} alt={alt} width={1440} height={960} unoptimized />
        <span aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M3 8V3h5m4 0h5v5M3 12v5h5m4 0h5v-5" />
          </svg>
        </span>
      </button>
      <dialog className="preview" ref={dialog} aria-label={title + ' screenshot'} data-lenis-prevent onClose={() => setZoom(false)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div>
          <strong>{title}</strong>
          <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <div className="preview-scroll">
          <button className="preview-image" type="button" aria-pressed={zoom}
            aria-label={zoom ? 'Fit screenshot' : 'Zoom in'} onClick={() => setZoom(!zoom)}>
            <Image src={src} alt={alt} width={1440} height={960} unoptimized />
          </button>
        </div>
      </dialog>
    </>
  );
}
