'use client';

import Image from 'next/image';
import { drawPortrait } from './drawPortrait';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { nextPortraitMode, shouldShowFullAscii, type PortraitMode } from './profilePortraitState';

export function ProfilePortrait() {
  const photo = useRef<HTMLImageElement>(null);
  const art = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<PortraitMode>('split');
  const [hoverPreview, setHoverPreview] = useState(false);
  const [suppressHover, setSuppressHover] = useState(false);
  const showFullAscii = shouldShowFullAscii(mode, hoverPreview, suppressHover);

  const label = mode === 'ascii' ? 'Back to split view' : 'Switch to ASCII';

  useEffect(() => {
    const image = photo.current;
    const canvas = art.current;
    if (!image || !canvas) return;
    const draw = () => {
      if (image.complete && image.naturalWidth) drawPortrait(image, canvas);
    };
    const resize = new ResizeObserver(draw);
    resize.observe(image);
    image.addEventListener('load', draw);
    return () => {
      resize.disconnect();
      image.removeEventListener('load', draw);
    };
  }, []);

  const handleToggle = () => {
    const nextMode = nextPortraitMode(mode);
    setMode(nextMode);
    setSuppressHover(nextMode === 'split');
  };

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'mouse') setHoverPreview(true);
  };

  const handlePointerLeave = () => {
    setHoverPreview(false);
    setSuppressHover(false);
  };

  return (
    <button
      className={`profile-portrait${showFullAscii ? ' is-ascii' : ''}`}
      type="button"
      aria-pressed={mode === 'ascii'}
      aria-label={label + " — Rewas Khatri portrait"}
      onClick={handleToggle}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <span className="portrait-photo">
        <Image
          src="/rewas-professional.png"
          ref={photo}
          alt=""
          width={1254}
          height={1254}
          loading="eager"
          sizes="(max-width: 780px) 92vw, 40vw"
        />
      </span>
      <span className="profile-ascii-art">
        <canvas ref={art} width={1296} height={1296} hidden aria-hidden="true" />
      </span>
      <span className="portrait-mode" aria-hidden="true">{label} <span>⇄</span></span>
    </button>
  );
}
