export type PortraitMode = 'split' | 'ascii';

export function nextPortraitMode(current: PortraitMode): PortraitMode {
  return current === 'split' ? 'ascii' : 'split';
}
