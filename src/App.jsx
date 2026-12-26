{/*import "./App.css";
import PokemonCard from "./PokemonCard.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Section from "./Section.jsx";
import TrainersNote from "./TrainersNote.jsx";
import TeamSummary from "./TeamSummary.jsx";
import TeamPage from "./TeamPage.jsx";
import PokemonPage, { MissingPage } from "./PokemonPage.jsx";
import useTeam from "./useTeam.js";
import roster from "./pokemon.js";
import { Navigate, Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";

const gridClasses = "grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-3";
const NOTES_KEY = "pokedex-notes";
const fieldClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";

export default function App() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [sortBy, setSortBy] = useState("number");

  const team = useTeam(roster);

  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(NOTES_KEY)) ?? [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  const members = team.memberIds
    .map((id) => roster.find((p) => p.id === id))
    .filter(Boolean);
  const pending = roster.find((p) => p.id === team.pendingId) ?? null;

  const types = ["All", ...new Set(roster.map((p) => p.type))];

  const filtered = roster.filter(
    (p) =>
      p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (type === "All" || p.type === type)
  );

  const sorted = [...filtered].sort((a, b) =>
    sortBy === "number" ? a.id - b.id : a.name.localeCompare(b.name)
  );

  const starters = sorted.filter((p) => p.group === "Kanto Starters");
  const others = sorted.filter((p) => p.group === "Other Kanto Pokémon");

  function clearFilters() {
    setQuery("");
    setType("All");
    setSortBy("number");
  }

  function renderCard(p) {
    return (
      <PokemonCard
        key={p.id}
        pokemon={p}
        selected={team.memberIds.includes(p.id)}
        captain={team.captainId === p.id}
        locked={team.isChoosing}
        onToggle={() => team.toggleMember(p.id)}
      />
    );
  }

  const rosterPage = (
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-4 py-6">
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] lg:items-end">
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Search Pokémon
          <input
            type="search"
            className={fieldClass}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Type
          <select
            className={fieldClass}
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t === "All" ? "All types" : t}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Sort by
          <select
            className={fieldClass}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="number">Pokédex number</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>

        <button
          type="button"
          onClick={clearFilters}
          className={`${fieldClass}  text-sm font-medium hover:bg-slate-100`}
        >
          Clear filters
        </button>
      </div>

      <p role="status" className="text-center font-semibold">
        Showing {filtered.length} of {roster.length} Pokémon
      </p>

      <TeamSummary
        members={members}
        captainId={team.captainId}
        pending={pending}
        maxTeam={team.maxTeam}
        onRemove={team.removeMember}
        onClear={team.clearTeam}
        onMakeCaptain={team.makeCaptain}
        onReplace={team.confirmReplacement}
        onCancel={team.cancelReplacement}
      />

      {filtered.length === 0 && (
        <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center text-slate-700">
          No Pokémon match these filters.
        </p>
      )}

      <div id="roster" className="space-y-8">
        {starters.length > 0 && (
          <Section title="Kanto Starters">
            <div className={gridClasses}>{starters.map(renderCard)}</div>
          </Section>
        )}

        {others.length > 0 && (
          <Section title="Other Kanto Pokémon">
            <div className={gridClasses}>{others.map(renderCard)}</div>
          </Section>
        )}
      </div>

      <Section title="Trainer's Notes">
        <TrainersNote roster={roster} notes={notes} setNotes={setNotes} />
      </Section>

      <Section title="Trainer’s Guide">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700">
          <p>Choosing your first Pokémon is exciting. Here are three tips.</p>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>Choose a partner you like, because you will train together a lot.</li>
            <li>Learn which types are strong or weak against each other.</li>
            <li>Be patient, since every Pokémon needs time to grow.</li>
          </ul>
        </div>
      </Section>
    </main>
  );

  return (
    <div className="flex min-h-screen flex-col bg-amber-100 text-slate-900">
      <Header teamCount={members.length} maxTeam={team.maxTeam} />
      <Routes>
        <Route path="/" element={rosterPage} />
        <Route
          path="/team"
          element={
            <TeamPage
              members={members}
              captainId={team.captainId}
              maxTeam={team.maxTeam}
              locked={team.isChoosing}
              onRemove={team.removeMember}
              onMakeCaptain={team.makeCaptain}
              onClear={team.clearTeam}
            />
          }
        />
        <Route path="/pokemon/:id" element={<PokemonPage roster={roster} />} />
        <Route path="*" element={<MissingPage title="Page not found" />} />
      </Routes>
      <Footer />
    </div>
  );
}*/}


import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import PokemonCard from "./PokemonCard.jsx";
import PokemonDetails from "./PokemonDetails.jsx";
import PokemonPage, { MissingPage } from "./PokemonPage.jsx";
import TeamPage from "./TeamPage.jsx";
import TeamSummary from "./TeamSummary.jsx";
import TrainersNote from "./TrainersNote.jsx";
import { filterRoster } from "./filterRoster.js";
import { sortRoster } from "./sortRoster.js";
import roster from "./pokemon.js";
import useTeam from "./useTeam.js";

const pokemonTypes = ["All", ...new Set(roster.map((pokemon) => pokemon.type))];
const fieldClass =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

export default function App() {
  const { teamIds, toggleMember, clearTeam } = useTeam();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [order, setOrder] = useState("roster");
  const [openPokemonId, setOpenPokemonId] = useState(null);
  

  const teamMembers = roster.filter((pokemon) => teamIds.includes(pokemon.id));
  const visiblePokemon = sortRoster(filterRoster(roster, query, type), order);

  function clearFilters() {
    setQuery("");
    setType("All");
  }

  const rosterPage = (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
      <section className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Kanto Pokédex
        </h1>
        <p className="max-w-2xl text-stone-600">
          Browse the roster, check live facts, and build a team.
        </p>
      </section>

      <section id="roster" className="space-y-5">
        <div className="rounded-2xl border border-stone-200 bg-[#fffdf8] p-5 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_150px_180px_auto] xl:items-end">
            <label className="grid gap-1.5 text-sm font-semibold text-stone-700">
              Search
              <input
                type="search"
                className={fieldClass}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try Squirtle"
              />
            </label>

            <label className="grid gap-1.5 text-sm font-semibold text-stone-700">
              Type
              <select
                className={fieldClass}
                value={type}
                onChange={(event) => setType(event.target.value)}
              >
                {pokemonTypes.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5 text-sm font-semibold text-stone-700">
              Sort by
              <select
                className={fieldClass}
                value={order}
                onChange={(event) => setOrder(event.target.value)}
              >
                <option value="roster">Roster order</option>
                <option value="name-asc">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
              </select>
            </label>

            <button
              type="button"
              className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          </div>
        </div>

        <TeamSummary
          members={teamMembers}
          onRemove={toggleMember}
          onClear={clearTeam}
        />

        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Pokémon roster
          </h2>
          <p role="status" className="text-sm text-stone-600">
            {visiblePokemon.length} Pokémon found
          </p>
        </div>

        {visiblePokemon.length === 0 ? (
          <p className="rounded-2xl border border-stone-200 bg-[#fffdf8] p-6 text-stone-700">
            No Pokémon match your filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePokemon.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                selected={teamIds.includes(pokemon.id)}
                onTeamToggle={toggleMember}
                Details={PokemonDetails}
                open={openPokemonId === pokemon.id}
                onToggle={() =>
                  setOpenPokemonId((openId) =>
                    openId === pokemon.id ? null : pokemon.id
                  )
                }
              />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Trainer note
        </h2>
        <TrainersNote />
      </section>
    </main>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f0e6] text-slate-900">
      <Header teamCount={teamIds.length} />
      <Routes>
        <Route path="/" element={<Navigate to="/pokemon" replace />} />
        <Route path="/pokemon" element={rosterPage} />
        <Route
          path="/team"
          element={<TeamPage members={teamMembers} onRemove={toggleMember} />}
        />
        <Route path="/pokemon/:id" element={<PokemonPage roster={roster} />} />
        <Route path="*" element={<MissingPage title="Page not found" />} />
      </Routes>
      <Footer />
    </div>
  );
}
