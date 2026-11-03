import test from 'node:test';
import assert from 'node:assert/strict';
import { countdown } from '../src/countdown.ts';
const target = '2030-02-03T00:00:00+05:30';
test('IST target equals February 2 at 18:30 UTC', () => {
  assert.equal(Date.parse(target), Date.parse('2030-02-02T18:30:00Z'));
});
test('rollover preserves complete days, hours, minutes and seconds', () => {
  assert.deepEqual(countdown(target, Date.parse(target) - 90061000), { arrived: false, values: [1, 1, 1, 1] });
});
test('never displays zero seconds early', () => {
  assert.deepEqual(countdown(target, Date.parse(target) - 1), { arrived: false, values: [0, 0, 0, 1] });
});
test('arrival and later dates clamp to zero', () => {
  for (const offset of [0, 1, 86400000]) assert.deepEqual(countdown(target, Date.parse(target) + offset), { arrived: true, values: [0, 0, 0, 0] });
});
test('rejects invalid target', () => assert.throws(() => countdown('invalid')));
