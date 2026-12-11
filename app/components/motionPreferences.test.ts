import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldUseScrollMotion } from './motionPreferences.ts';

test('disables scroll-linked motion for reduced-motion users', () => {
  assert.equal(shouldUseScrollMotion({ reducedMotion: true, viewportWidth: 1440 }), false);
});

test('disables scroll-linked motion below the phone breakpoint', () => {
  assert.equal(shouldUseScrollMotion({ reducedMotion: false, viewportWidth: 639 }), false);
});

test('enables scroll-linked motion on larger viewports', () => {
  assert.equal(shouldUseScrollMotion({ reducedMotion: false, viewportWidth: 640 }), true);
});
