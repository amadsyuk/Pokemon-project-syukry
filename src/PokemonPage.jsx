/*import { Link, useLocation, useParams } from "react-router-dom";
import PokemonDetails from "./PokemonDetails.jsx";
import TypeBadges from "./TypeBadges.jsx";
import { artworkUrl } from "./pokemon.js";

export default function PokemonPage({ roster = [] }) {
  const { id } = useParams();
  const location = useLocation();
  const fromTeam = location.state?.from === "team";
  const linkState = fromTeam ? { from: "team" } : { from: "roster" };

  const currentIndex = roster.findIndex((item) => String(item.id) === id);
  if (currentIndex === -1) {
    return <MissingPage title="Pokémon not found" />;
  }

  const pokemon = roster[currentIndex];
  const previous = currentIndex > 0 ? roster[currentIndex - 1] : null;
  const next =
    currentIndex < roster.length - 1 ? roster[currentIndex + 1] : null;

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          <span aria-hidden="true">←</span> Back to roster
        </Link>

        {fromTeam && (
          <Link
            to="/team"
            className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <span aria-hidden="true">←</span> Back to team
          </Link>
        )}
      </div>

      <article className="mt-5 grid gap-6 rounded-2xl border border-stone-200 bg-[#fffdf8] p-5 shadow-sm sm:p-8 md:grid-cols-[1fr_1.2fr]">
        <div className="flex items-center justify-center rounded-xl bg-[#f4efe4] p-6">
          <img
            src={artworkUrl(pokemon.id)}
            alt={pokemon.name}
            className="h-56 w-56 max-w-full object-contain sm:h-64 sm:w-64"
          />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-stone-600">
              #{String(pokemon.id).padStart(3, "0")}
            </span>
            <TypeBadges type={pokemon.type} />
          </div>

          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
              {pokemon.name}
            </h1>
            <p className="mt-1 text-stone-600">{pokemon.description}</p>
          </div>

          <PokemonDetails key={pokemon.id} id={pokemon.id} />
        </div>
      </article>

      {(previous || next) && (
        <nav
          aria-label="Other Pokémon"
          className="mt-5 grid grid-cols-2 gap-3"
        >
          {previous && (
            <Link
              to={`/pokemon/${previous.id}`}
              state={linkState}
              className="col-start-1 rounded-lg bg-amber-300 p-3 text-left hover:bg-blue-200"
            >
              <span className="block text-xs text-slate-600">
                ← Previous Pokémon
              </span>
              <span className="font-semibold">{previous.name}</span>
            </Link>
          )}
          {next && (
            <Link
              to={`/pokemon/${next.id}`}
              state={linkState}
              className="col-start-2 rounded-lg bg-amber-300 p-3 text-right hover:bg-blue-200"
            >
              <span className="block text-xs text-slate-600">
                Next Pokémon →
              </span>
              <span className="font-semibold">{next.name}</span>
            </Link>
          )}
        </nav>
      )}
    </main>
  );
}

export function MissingPage({ title }) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <section className="space-y-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
          Kanto Pokédex
        </p>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <p className="text-stone-600">
          Head back to the roster to keep browsing.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <span aria-hidden="true">←</span> Back to roster
          </Link>
          <Link
            to="/team"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100"
          >
            Go to team
          </Link>
        </div>
      </section>
    </main>
  );
}*/

import { Link, useLocation, useParams } from "react-router-dom";
import PokemonDetails from "./PokemonDetails.jsx";
import TypeBadges from "./TypeBadges.jsx";
import { artworkUrl } from "./pokemon.js";

const pagerClass =
  "inline-flex items-center rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

export default function PokemonPage({ roster }) {
  const { id } = useParams();
  const { state } = useLocation();
  const index = roster.findIndex((item) => String(item.id) === id);
  const pokemon = roster[index];

  if (!pokemon) {
    return <MissingPage title="Pokémon not found" />;
  }

  const previous = roster[index - 1];
  const next = roster[index + 1];
  const returnState = state?.fromTeam ? { fromTeam: true } : undefined;

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
        <Link
          to="/pokemon"
          className="inline-flex items-center gap-2 text-stone-700 underline-offset-4 hover:text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          <span aria-hidden="true">←</span> Back to roster
        </Link>
        {returnState && (
          <Link
            to="/team"
            className="inline-flex items-center gap-2 text-stone-700 underline-offset-4 hover:text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <span aria-hidden="true">←</span> Back to team
          </Link>
        )}
      </div>

      <article className="mt-5 grid gap-6 rounded-2xl border border-stone-200 bg-[#fffdf8] p-5 shadow-sm sm:p-8 md:grid-cols-[1fr_1.2fr]">
        <div className="flex items-center justify-center rounded-xl bg-[#f4efe4] p-6">
          <img
            src={artworkUrl(pokemon.id)}
            alt=""
            className="h-56 w-56 max-w-full object-contain sm:h-64 sm:w-64"
          />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-stone-600">
              #{String(pokemon.id).padStart(3, "0")}
            </span>
            <TypeBadges type={pokemon.type} />
          </div>

          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
              {pokemon.name}
            </h1>
            <p className="mt-1 text-stone-600">{pokemon.description}</p>
          </div>

          <PokemonDetails key={pokemon.id} id={pokemon.id} />
        </div>
      </article>

      <nav
        aria-label="Previous and next Pokémon"
        className="mt-6 flex flex-wrap items-center justify-between gap-3"
      >
        {previous && (
          <Link
            to={`/pokemon/${previous.id}`}
            state={returnState}
            className={pagerClass}
          >
            <span aria-hidden="true">←</span>&nbsp;Previous Pokémon: {previous.name}
          </Link>
        )}
        {next && (
          <Link
            to={`/pokemon/${next.id}`}
            state={returnState}
            className={pagerClass}
          >
            Next Pokémon: {next.name}&nbsp;<span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </main>
  );
}

export function MissingPage({ title }) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <section className="space-y-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
          Kanto Pokédex
        </p>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <p className="text-stone-600">
          Head back to the roster to keep browsing.
        </p>
        <Link
          to="/pokemon"
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          <span aria-hidden="true">←</span> Back to roster
        </Link>
      </section>
    </main>
  );
}
