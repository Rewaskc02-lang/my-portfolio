import test from 'node:test';
import assert from 'node:assert/strict';
import { getProjectOffset, shouldUseScrollMotion } from './motionPreferences.ts';

test('disables scroll-linked motion for reduced-motion users', () => {
  assert.equal(shouldUseScrollMotion({ reducedMotion: true, viewportWidth: 1440 }), false);
});

test('disables scroll-linked motion below the phone breakpoint', () => {
  assert.equal(shouldUseScrollMotion({ reducedMotion: false, viewportWidth: 639 }), false);
});

test('enables scroll-linked motion on larger viewports', () => {
  assert.equal(shouldUseScrollMotion({ reducedMotion: false, viewportWidth: 640 }), true);
});

test('alternates project entrance direction without changing distance', () => {
  assert.equal(getProjectOffset(0), -40);
  assert.equal(getProjectOffset(1), 40);
  assert.equal(getProjectOffset(4), -40);
});
