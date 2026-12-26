import { TYPES } from "./query.js";


const CHART = {
  normal: ["", "rock steel", "ghost"],
  fire: ["grass ice bug steel", "fire water rock dragon", ""],
  water: ["fire ground rock", "water grass dragon", ""],
  electric: ["water flying", "electric grass dragon", "ground"],
  grass: ["water ground rock", "fire grass poison flying bug dragon steel", ""],
  ice: ["grass ground flying dragon", "fire water ice steel", ""],
  fighting: ["normal ice rock dark steel", "poison flying psychic bug fairy", "ghost"],
  poison: ["grass fairy", "poison ground rock ghost", "steel"],
  ground: ["fire electric poison rock steel", "grass bug", "flying"],
  flying: ["grass fighting bug", "electric rock steel", ""],
  psychic: ["fighting poison", "psychic steel", "dark"],
  bug: ["grass psychic dark", "fire fighting poison flying ghost steel fairy", ""],
  rock: ["fire ice flying bug", "fighting ground steel", ""],
  ghost: ["psychic ghost", "dark", "normal"],
  dragon: ["dragon", "steel", "fairy"],
  dark: ["psychic ghost", "fighting dark fairy", ""],
  steel: ["ice rock fairy", "fire water electric steel", ""],
  fairy: ["fighting dragon dark", "fire poison steel", ""],
};


export function multiplier(attack, defenders) {
  const [double, half, none] = CHART[attack].map((text) => text.split(" "));
  let result = 1;


  for (const type of defenders) {
    if (double.includes(type)) result = result * 2;
    if (half.includes(type)) result = result * 0.5;
    if (none.includes(type)) result = 0;
  }
  return result;
}

// Sort all 18 attack types into three groups.
export function defensiveMatchups(types) {
  const all = TYPES.map((type) => ({ type: type, times: multiplier(type, types) }));
  return {
    "Weak to": all.filter((item) => item.times > 1),
    "Resistant to": all.filter((item) => item.times > 0 && item.times < 1),
    "Immune to": all.filter((item) => item.times === 0),
  };
}
