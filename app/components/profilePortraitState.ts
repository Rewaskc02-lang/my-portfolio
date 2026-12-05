export type PortraitMode = 'split' | 'ascii';

export function nextPortraitMode(current: PortraitMode): PortraitMode {
  return current === 'split' ? 'ascii' : 'split';
}

export function shouldShowFullAscii(
  mode: PortraitMode,
  hoverPreview: boolean,
  suppressHover: boolean,
): boolean {
  return mode === 'ascii' || (hoverPreview && !suppressHover);
}
