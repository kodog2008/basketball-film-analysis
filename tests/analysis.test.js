const test = require('node:test');
const assert = require('node:assert/strict');
const { teams, passingRates, paintScenario } = require('../src/analysis');

test('equal possessions conceal a 97-pass gap', () => {
  assert.equal(teams[0].possessions, teams[1].possessions);
  assert.equal(teams[1].passes - teams[0].passes, 97);
});
test('time-adjusted rates match the coaching report to one decimal', () => {
  assert.deepEqual(teams.map(t => passingRates(t).perTen.toFixed(1)), ['2.6', '2.8']);
  assert.deepEqual(teams.map(t => passingRates(t).perTrip.toFixed(1)), ['2.8', '5.1']);
});
test('bad denominators fail instead of returning Infinity', () => {
  for (const x of [{possessions: 0}, {secondsPerTrip: 0}, {passes: -1}, {secondsPerTrip: NaN}]) {
    assert.throws(() => passingRates({...teams[0], ...x}), RangeError);
  }
});
test('baseline and full reassignment stay within the 43 possessions', () => {
  assert.deepEqual(paintScenario(0), { touches: 23, gain: 0, total: 37 });
  assert.equal(paintScenario(20).touches, 43);
  assert.equal(paintScenario(4).gain.toFixed(1), '4.6');
});
test('a trip cannot be divided, added twice, or taken from an empty group', () => {
  for (const n of [-1, 0.5, 21]) assert.throws(() => paintScenario(n), RangeError);
});
