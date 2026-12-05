import assert from 'node:assert/strict';
import test from 'node:test';
import { nextPortraitMode, shouldShowFullAscii } from './profilePortraitState.ts';

test('a second portrait click returns from ASCII to the split view', () => {
  assert.equal(nextPortraitMode('split'), 'ascii');
  assert.equal(nextPortraitMode('ascii'), 'split');
});

test('returning to split stays visible while the pointer remains over the portrait', () => {
  assert.equal(shouldShowFullAscii('split', true, true), false);
  assert.equal(shouldShowFullAscii('split', false, false), false);
  assert.equal(shouldShowFullAscii('ascii', true, false), true);
});
