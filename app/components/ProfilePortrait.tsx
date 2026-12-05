'use client';

import Image from 'next/image';
import { useState, type PointerEvent } from 'react';
import { nextPortraitMode, shouldShowFullAscii, type PortraitMode } from './profilePortraitState';

export function ProfilePortrait() {
  const [mode, setMode] = useState<PortraitMode>('split');
  const [hoverPreview, setHoverPreview] = useState(false);
  const [suppressHover, setSuppressHover] = useState(false);
  const showFullAscii = shouldShowFullAscii(mode, hoverPreview, suppressHover);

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
      aria-label={mode === 'ascii'
        ? 'ASCII portrait of Rewas Khatri. Activate to return to the split photo and ASCII view.'
        : 'Split photo and ASCII portrait of Rewas Khatri. Activate to expand the ASCII view.'}
      onClick={handleToggle}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <span className="portrait-photo">
        <Image
          src="/rewas-professional.png"
          alt="Professional portrait of Rewas Khatri"
          width={1254}
          height={1254}
          loading="eager"
          sizes="(max-width: 896px) 100vw, 42vw"
        />
      </span>
      <span className="profile-ascii-art">
        <Image
          src="/rewas-ascii-v3.png"
          alt="Dense tonal ASCII portrait of Rewas Khatri"
          width={1024}
          height={1024}
          loading="eager"
          sizes="(max-width: 896px) 100vw, 42vw"
          unoptimized
        />
      </span>
      <span className="portrait-mode caption-3" aria-hidden="true">PHOTO / ASCII</span>
      <span className="portrait-caption caption-3">One portrait, two render modes</span>
    </button>
  );
}
