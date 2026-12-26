/*import { useState } from "react";
import { Link } from "react-router-dom";
import { artworkUrl } from "./pokemon.js";
import PokemonDetails from "./PokemonDetails.jsx";

const badgeColors = {
  Grass: "bg-emerald-100 text-emerald-900",
  Fire: "bg-orange-100 text-orange-900",
  Water: "bg-sky-100 text-sky-900",
  Rock: "bg-gray-100 text-gray-900",
  Electric: "bg-yellow-100 text-yellow-900",
  Normal: "bg-amber-100 text-amber-900",
  Psychic: "bg-pink-100 text-pink-900",
};

const defaultBadge = "bg-slate-200 text-slate-800";

export default function PokemonCard({ pokemon, selected, captain, locked, onToggle }) {
  const badgeClasses = badgeColors[pokemon.type] ?? defaultBadge;
  const src = artworkUrl(pokemon.id);

  const [showDetails, setShowDetails] = useState(false);
  const [level, setLevel] = useState(1);

  const buttonClasses =
    "rounded-sm border bg-white px-2 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <article className={`rounded-xl border bg-white p-4 ${selected ? "ring-4 ring-green-600" : ""}`}>
      <img src={src} alt={pokemon.name} loading="lazy" className="h-40 w-full object-contain" />
      <p className="text-sm font-semibold text-slate-500">
        #{String(pokemon.id).padStart(3, "0")}
      </p>
      <h3 className="text-xl font-bold">{pokemon.name}</h3>

      <div className="mt-2 flex flex-wrap justify-center gap-2">
        <span className={`inline-block rounded-full px-2 py-1 text-xs font-medium ${badgeClasses}`}>
          {pokemon.type}
        </span>
        {captain && (
          <span className="inline-block rounded-full bg-amber-200 px-2 py-1 text-xs font-bold text-amber-900">
            Captain
          </span>
        )}
      </div>

      <div className="mt-2 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          className="cursor-pointer rounded-sm border bg-green-400 px-2 py-1 font-medium disabled:cursor-not-allowed disabled:opacity-50"
          aria-pressed={selected}
          disabled={locked}
          onClick={onToggle}
        >
          Select for team
        </button>
        <button
          type="button"
          className={buttonClasses}
          aria-expanded={showDetails}
          onClick={() => setShowDetails((previous) => !previous)}
        >
          {showDetails ? "Hide details" : "Show details"}
        </button>
      </div>

      <p className="mt-2 font-semibold">{selected ? "On your team" : "Not selected"}</p>

      <p className="mt-3 border-t pt-3">
        <Link
          to={`/pokemon/${pokemon.id}`}
          state={{ from: "roster" }}
          className="text-sm font-semibold text-slate-600 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Open {pokemon.name} page <span aria-hidden="true">→</span>
        </Link>
      </p>

      {showDetails && (
        <div className="mt-2">
          <p className="text-slate-600">{pokemon.description}</p>
          <PokemonDetails key={pokemon.id} id={pokemon.id} />

          <p className="font-semibold" aria-live="polite">
            Training level: {level} / 5
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              className={buttonClasses}
              type="button"
              onClick={() => setLevel((previous) => Math.max(1, previous - 1))}
              disabled={level === 1}
            >
              −1
            </button>
            <button
              className={buttonClasses}
              type="button"
              onClick={() => setLevel((previous) => Math.min(5, previous + 1))}
              disabled={level === 5}
            >
              +1
            </button>
            <button
              className={buttonClasses}
              type="button"
              onClick={() => setLevel(1)}
            >
              Reset level
            </button>
          </div>
        </div>
      )}
    </article>
  );
}*/

import { Link } from "react-router-dom";
import { useTeam } from "./team.jsx";

export default function PokemonCard({ pokemon }) {
  const { team, toggle } = useTeam();

  const onTeam = team.some((member) => member.id === pokemon.id);
  const teamFull = team.length >= 6;

  let total = 0;
  for (const value of pokemon.stats) {
    total = total + value;
  }

  return (
    <li className="card">
      <img src={pokemon.art} alt="" loading="lazy" />
      <div>
        <h2><Link to={`/pokemon/${pokemon.id}`}>{pokemon.name}</Link></h2>
        <p>#{pokemon.id} · {pokemon.types.join(" / ")}</p>
        <p>Base stat total: {total}</p>
        <button aria-pressed={onTeam} disabled={!onTeam && teamFull} onClick={() => toggle(pokemon)}>
          {onTeam ? "✓ On team, remove" : "Add to team"}
        </button>
      </div>
    </li>
  );
}

