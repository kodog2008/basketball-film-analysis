// Anonymous team totals from a reviewed half-court comparison.
// Average times in the original report were rounded to tenths of a second.
const teams = [
  { name: 'Team A', possessions: 43, passes: 122, secondsPerTrip: 11.0 },
  { name: 'Team B', possessions: 43, passes: 219, secondsPerTrip: 18.4 }
];

function passingRates({ passes, possessions, secondsPerTrip }) {
  if (!Number.isInteger(passes) || passes < 0 ||
      !Number.isInteger(possessions) || possessions < 1 ||
      !Number.isFinite(secondsPerTrip) || secondsPerTrip <= 0) {
    throw new RangeError('Use whole counts and a positive frontcourt time.');
  }
  const perTrip = passes / possessions;
  return { perTrip, perTen: 10 * perTrip / secondsPerTrip };
}

// Adapted from the report's "What if?" calculation.
// 32 points on 23 trips with paint touches, 5 points on 20 without.
function paintScenario(extra) {
  if (!Number.isInteger(extra) || extra < 0 || extra > 20) {
    throw new RangeError('Only 20 trips can be reassigned.');
  }
  const gain = extra * (32 / 23 - 5 / 20);
  return { touches: 23 + extra, gain, total: 37 + gain };
}

if (typeof module !== 'undefined') module.exports = { teams, passingRates, paintScenario };
