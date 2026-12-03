import assert from 'node:assert/strict';
import test from 'node:test';
import { nextPortraitMode } from './profilePortraitState.ts';

test('a second portrait click returns from ASCII to the split view', () => {
  assert.equal(nextPortraitMode('split'), 'ascii');
  assert.equal(nextPortraitMode('ascii'), 'split');
});
