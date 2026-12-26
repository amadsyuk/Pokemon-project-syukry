/*import { Link } from "react-router-dom";
import TypeBadges from "./TypeBadges.jsx";
import { artworkUrl } from "./pokemon.js";

export default function TeamPage({
  members,
  captainId,
  maxTeam,
  locked,
  onRemove,
  onMakeCaptain,
  onClear,
}) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">
            Your Team
          </h2>
          <p role="status" className="text-sm font-medium text-slate-700">
            Team count: {members.length} / {maxTeam}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
          >
            ← Back to roster
          </Link>
          {members.length > 0 && (
            <button
              type="button"
              disabled={locked}
              onClick={onClear}
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 enabled:hover:bg-slate-100 disabled:opacity-50"
            >
              Clear team
            </button>
          )}
        </div>
      </div>

      {members.length === 0 ? (
        <section className="space-y-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-8 text-center shadow-sm">
          <p className="text-lg font-semibold text-slate-800">
            Your team is currently empty.
          </p>
          <p className="text-sm text-slate-600">
            Head to the roster to pick up to {maxTeam} Pokémon for your team.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            Browse roster
          </Link>
        </section>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((pokemon) => (
            <li
              key={pokemon.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-4 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-center rounded-xl bg-[#f4efe4] p-4">
                  <img
                    src={artworkUrl(pokemon.id)}
                    alt={pokemon.name}
                    className="h-36 w-36 object-contain"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    #{String(pokemon.id).padStart(3, "0")}
                  </span>
                  {pokemon.id === captainId && (
                    <span className="rounded-full bg-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                      Captain
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {pokemon.name}
                </h3>
                <TypeBadges type={pokemon.type} />
                <p className="text-sm text-slate-600">{pokemon.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 border-t pt-3">
                <Link
                  to={`/pokemon/${pokemon.id}`}
                  state={{ from: "team" }}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  View details
                </Link>
                <button
                  type="button"
                  disabled={locked || pokemon.id === captainId}
                  onClick={() => onMakeCaptain(pokemon.id)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 enabled:hover:bg-slate-100 disabled:opacity-50"
                >
                  Make captain
                </button>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => onRemove(pokemon.id)}
                  className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-semibold text-white enabled:hover:bg-red-700 disabled:opacity-50"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}*/

import { Link } from "react-router-dom";
import TypeBadges from "./TypeBadges.jsx";
import { artworkUrl } from "./pokemon.js";

const secondaryButtonClass =
  "rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

export default function TeamPage({ members, onRemove }) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <section className="space-y-1">
        <h1 className="text-4xl font-black tracking-tight text-slate-900">
          Your team
        </h1>
        <p className="text-stone-600">Team count: {members.length}</p>
      </section>

      {members.length === 0 ? (
        <section className="space-y-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Your team is empty</h2>
          <p className="text-stone-600">
            Open the roster to add Pokémon to your team.
          </p>
          <Link
            to="/pokemon"
            className="inline-flex items-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            Browse the roster
          </Link>
        </section>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {members.map((pokemon) => (
            <li key={pokemon.id}>
              <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#f4efe4]">
                    <img
                      src={artworkUrl(pokemon.id)}
                      alt=""
                      className="h-16 w-16 object-contain"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Link
                      to={`/pokemon/${pokemon.id}`}
                      state={{ fromTeam: true }}
                      className="text-lg font-bold text-slate-900 underline-offset-4 hover:text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                    >
                      {pokemon.name}
                    </Link>
                    <TypeBadges type={pokemon.type} />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onRemove(pokemon.id)}
                    className={secondaryButtonClass}
                  >
                    Remove {pokemon.name}
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

