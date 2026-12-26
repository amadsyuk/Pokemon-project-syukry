import { TYPES } from "./query.js";
import { multiplier } from "./typeChart.js";

// Average of a list of numbers, rounded. An empty list gives 0.
function average(numbers) {
  if (numbers.length === 0) return 0;
  let total = 0;
  for (const number of numbers) total = total + number;
  return Math.round(total / numbers.length);
}

// The team's average for each of the six stats.
export function averageStats(team) {
  return [0, 1, 2, 3, 4, 5].map((i) => average(team.map((p) => p.stats[i])));
}

export function averageTotal(team) {
  const totals = team.map((p) => p.stats.reduce((sum, value) => sum + value, 0));
  return average(totals);
}

// Types that at least one of our own types hits for double damage.
export function coveredTypes(team) {
  return TYPES.filter((defender) =>
    team.some((p) => p.types.some((attack) => multiplier(attack, [defender]) > 1))
  );
}

// Attack types that hurt two or more members extra.
export function sharedWeaknesses(team) {
  return TYPES.filter((attack) => {
    const weak = team.filter((p) => multiplier(attack, p.types) > 1);
    return weak.length >= 2;
  });
}
