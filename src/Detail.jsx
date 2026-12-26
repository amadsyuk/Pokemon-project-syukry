import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { defensiveMatchups } from "./typeChart.js";
import { useTeam } from "./team.jsx";
import { usePokemonDetail } from "./usePokemonDetail.js";
import Evolution from "./Evolution.jsx";
import { words } from "./words.js";

const STATS = ["HP", "Attack", "Defense", "Special attack", "Special defense", "Speed"];


function fraction(number) {
  if (number === 0.25) return "1/4";
  if (number === 0.5) return "1/2";
  return number;
}

export default function Detail() {
  const { id } = useParams();
  const [attempt, setAttempt] = useState(0);
  const number = Number(id);
  if (!Number.isInteger(number) || number < 1 || number > 1025) {
    return <><h1>Pokémon not found</h1><Link to="/">Back to the field guide</Link></>;
  }
  return <View key={`${id}-${attempt}`} id={number} retry={() => setAttempt((a) => a + 1)} />;
}

function View({ id, retry }) {
  const { data, error } = usePokemonDetail(id);
  const { team, toggle } = useTeam();

  const problem = error && (
    <div role="alert" className="notice">
      <p>{data ? "Live data didn’t load. Showing the sample’s basic facts." : "Couldn’t load this Pokémon. Check your connection."}</p>
      <button onClick={retry}>Try again</button> <Link to="/">Back to the field guide</Link>
    </div>
  );
  if (!data) return <><h1>Pokémon #{id}</h1>{problem || <p role="status">Loading…</p>}</>;

  const { pokemon: p, species: s, chain } = data;
  const member = team.some((m) => m.id === p.id);
  const full = team.length >= 6;
  const description = s?.flavor_text_entries.find((e) => e.language.name === "en")?.flavor_text.replace(/\s+/g, " ");

  return (
    <article className="detail profile">
      <section className="idcard" aria-label="Pokémon ID card">
        <p className="idcard-band">Pokédex ID · #{String(p.id).padStart(3, "0")}</p>
        <img className="idcard-photo" src={p.art} alt={`Artwork of ${words(p.name)}`} />
        <h1>{words(p.name)}</h1>
        <p className="idcard-types">
          {p.types.map((type) => <span key={type}>{type}</span>)}
        </p>
        {p.abilities && (
          <dl>
            <dt>Height</dt><dd>{p.height} m</dd>
            <dt>Weight</dt><dd>{p.weight} kg</dd>
            <dt>Habitat</dt><dd>{words(s.habitat?.name ?? "unknown")}</dd>
          </dl>
        )}
      </section>

      <div className="profile-info">
      {problem}
      {description && <p>{description}</p>}
      <button aria-pressed={member} disabled={!member && full} onClick={() => toggle(p)}>
        {member ? "✓ On team, remove" : "Add to team"}
      </button>{" "}
      <Link to={`/compare?a=${p.id}`}>Compare</Link>
      {!member && full && <p>Your team is full (6 of 6).</p>}

      {p.abilities && <p><strong>Abilities:</strong> {p.abilities.map(words).join(", ")}</p>}

      <h2>Base stats</h2>
      {p.stats.map((value, i) => (
        <label key={STATS[i]} className="stat">
          <span>{STATS[i]}: {value}</span>
          <meter min="0" max="255" value={value} />
        </label>
      ))}
      <p>Total: {p.stats.reduce((a, b) => a + b, 0)}</p>

      <h2>Type matchups</h2>
      {Object.entries(defensiveMatchups(p.types)).map(([title, list]) => (
        <p key={title}>
          <strong>{title}:</strong>{" "}
          {list.map((m) => `${m.type} (${fraction(m.times)}x)`).join(", ") || "none"}
        </p>
      ))}

      {chain && <><h2>Evolution</h2><ul><Evolution node={chain} current={p.id} /></ul></>}

      {s && (
        <>
          <h2>Training</h2>
          <p>Egg groups: {s.egg_groups.map((g) => words(g.name)).join(", ")}</p>
          <p>Growth rate: {words(s.growth_rate?.name ?? "unknown")}</p>
          <p>Capture rate: {s.capture_rate ?? "unknown"}</p>
          <p>Base happiness: {s.base_happiness ?? "unknown"}</p>
        </>
      )}
      </div>
    </article>
  );
}
