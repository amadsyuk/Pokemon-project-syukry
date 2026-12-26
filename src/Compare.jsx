import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getPokemon } from "./api.js";
import { useTeam } from "./team.jsx";
import { defensiveMatchups } from "./typeChart.js";
import { words } from "./words.js";
import sample from "./sample.json";

const STATS = ["HP", "Attack", "Defense", "Special attack", "Special defense", "Speed"];
const sum = (numbers) => numbers.reduce((total, value) => total + value, 0);

export default function Compare() {
  const [params, setParams] = useSearchParams();
  const { team } = useTeam();
  const [extra, setExtra] = useState([]);

  
  const choices = [...sample];
  for (const p of [...team, ...extra]) {
    if (!choices.some((c) => c.id === p.id)) choices.push(p);
  }

  const idA = Number(params.get("a")) || choices[0].id;
  const idB = Number(params.get("b")) || choices[1].id;
  const a = choices.find((p) => p.id === idA) ?? choices[0];
  let b = choices.find((p) => p.id === idB) ?? choices[1];
  if (b.id === a.id) b = choices.find((p) => p.id !== a.id);

  useEffect(() => {
    document.title = "Compare | Pokédex";
  }, []);

  
  useEffect(() => {
    const controller = new AbortController();
    for (const id of [idA, idB]) {
      if (choices.some((c) => c.id === id)) continue;
      getPokemon(id, controller.signal)
        .then((p) => setExtra((old) => [...old, p]))
        .catch(() => {}); // Keep the default choice if this fails.
    }
    return () => controller.abort();
  }, [idA, idB]);

  function choose(first, second) {
    setParams({ a: first, b: second });
  }

  const totalA = sum(a.stats);
  const totalB = sum(b.stats);
  let verdict = "The totals are tied.";
  if (totalA > totalB) verdict = `${words(a.name)} has the higher total.`;
  if (totalB > totalA) verdict = `${words(b.name)} has the higher total.`;

  return (
    <>
      <h1 className="compare-title">Compare</h1>
      <div className="trade-cards">
        <Side label="First Pokémon" pokemon={a} other={b} choices={choices} onChange={(id) => choose(id, b.id)} mirrored />
        <Side label="Second Pokémon" pokemon={b} other={a} choices={choices} onChange={(id) => choose(a.id, id)} />
      </div>
      <p className="verdict" role="status">
        Total: {totalA} and {totalB}. <span className="name">{verdict}</span>
      </p>
      <button className="swap" onClick={() => choose(b.id, a.id)}>⇄ Swap</button>
    </>
  );
}


function Side({ label, pokemon, other, choices, onChange, mirrored }) {
  return (
    <section className="trade-card">
      <div className="trade-band">
        <h2>{words(pokemon.name)}</h2>
        <span>{pokemon.types.join(" / ")}</span>
      </div>
      <div className="trade-body">
        <label>{label}
          <select value={pokemon.id} onChange={(e) => onChange(Number(e.target.value))}>
            {choices.map((c) => (
              <option key={c.id} value={c.id} disabled={c.id === other.id}>{words(c.name)}</option>
            ))}
          </select>
        </label>
        <img className="trade-art" src={pokemon.art} alt="" />

        {STATS.map((name, i) => {
          const higher = pokemon.stats[i] > other.stats[i];
          return (
            <div key={name} className={higher ? "trade-stat higher" : "trade-stat"}>
              <span>{name}</span>
              <strong>{higher ? "★ " : ""}{pokemon.stats[i]}</strong>
              <meter min="0" max="255" value={pokemon.stats[i]} className={mirrored ? "flip" : ""} aria-label={name} />
            </div>
          );
        })}

        <p className="trade-total">Total {sum(pokemon.stats)}</p>
        {Object.entries(defensiveMatchups(pokemon.types)).map(([title, list]) => (
          <p key={title}>
            <strong>{title}:</strong> {list.map((m) => `${m.type} ${m.times}x`).join(", ") || "none"}
          </p>
        ))}
      </div>
    </section>
  );
}
