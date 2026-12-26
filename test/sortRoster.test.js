import { test } from "node:test";
import assert from "node:assert/strict";
import { sortRoster } from "../src/sortRoster.js";

const disordered = [
  { id: 133, name: "Eevee" },
  { id: 7, name: "Squirtle" },
  { id: 1, name: "Bulbasaur" },
  { id: 129, name: "Magikarp" },
  { id: 4, name: "Charmander" },
];

function names(records) {
  return records.map((pokemon) => pokemon.name);
}

test("Name A–Z sorts the disordered fixture alphabetically", () => {
  assert.deepStrictEqual(names(sortRoster(disordered, "name-asc")), [
    "Bulbasaur",
    "Charmander",
    "Eevee",
    "Magikarp",
    "Squirtle",
  ]);
});

test("Name Z–A reverses the alphabetical order", () => {
  assert.deepStrictEqual(names(sortRoster(disordered, "name-desc")), [
    "Squirtle",
    "Magikarp",
    "Eevee",
    "Charmander",
    "Bulbasaur",
  ]);
});

test("sorting returns a new array and leaves the input unchanged", () => {
  const source = Object.freeze([...disordered]);
  const sorted = sortRoster(source, "name-asc");

  assert.notStrictEqual(sorted, source);
  assert.deepStrictEqual(names(source), [
    "Eevee",
    "Squirtle",
    "Bulbasaur",
    "Magikarp",
    "Charmander",
  ]);
});

test("sorting an empty roster returns an empty array", () => {
  assert.deepStrictEqual(sortRoster([], "name-desc"), []);
});

test("Roster order keeps the order it received", () => {
  assert.deepStrictEqual(names(sortRoster(disordered, "roster")), [
    "Eevee",
    "Squirtle",
    "Bulbasaur",
    "Magikarp",
    "Charmander",
  ]);
});
