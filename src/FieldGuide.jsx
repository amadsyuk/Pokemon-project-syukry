import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { TYPES } from "./query.js";
import { useTeam } from "./team.jsx";
import { usePokemonList } from "./usePokemonList.js";
import PokemonCard from "./PokemonCard.jsx";

export default function FieldGuide() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const type = params.get("type") ?? "";
  const sort = params.get("sort") ?? "id";
  const page = Number(params.get("page")) || 1;
  const view = params.get("view") ?? "grid";


  const [source, setSource] = useState("live");
  const [failed, setFailed] = useState(false);
  const { team } = useTeam();

  function showSampleInstead() {
    setFailed(true);
    setSource("sample");
  }

  const result = usePokemonList(source, q, type, sort, page, showSampleInstead);
  const loading = result === null;

  useEffect(() => {
    document.title = "Field guide | Pokédex";
  }, []);

  function switchSource() {
    setFailed(false);
    setSource(source === "live" ? "sample" : "live");
  }

  
  function update(name, value) {
    const next = new URLSearchParams(params);
    if (value) {
      next.set(name, value);
    } else {
      next.delete(name);
    }
    // A new search or filter starts again at page 1.
    if (name !== "page" && name !== "view") {
      next.delete("page");
    }
    setParams(next, { replace: name === "q" });
  }

  return (
    <>
      <h1>Field guide</h1>
      {failed && source === "sample" && (
        <p className="notice" role="alert">Live data didn’t load, so you’re seeing the 25-Pokémon sample.</p>
      )}
      <div className="controls">
        <label>Name or number
          <input type="search" value={q} onChange={(e) => update("q", e.target.value)} />
        </label>
        <label>Type
          <select value={type} onChange={(e) => update("type", e.target.value)}>
            <option value="">All types</option>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>Sort by
          <select value={sort} onChange={(e) => update("sort", e.target.value)}>
            <option value="id">Number</option>
            <option value="name">Name</option>
          </select>
        </label>
        <button onClick={() => update("view", view === "grid" ? "list" : "grid")}>
          Show as {view === "grid" ? "list" : "grid"}
        </button>
        <button onClick={switchSource}>
          Use {source === "live" ? "sample" : "live"} data
        </button>
      </div>

      <p role="status">{loading ? "Loading Pokémon…" : `${result.total} Pokémon found`}</p>
      {team.length >= 6 && <p>Your team is full (6 of 6). Remove one to add another.</p>}

      <ul className={view}>
        {loading
          ? Array.from({ length: 12 }, (_, i) => <li key={i} className="card skeleton" aria-hidden="true" />)
          : result.items.map((p) => <PokemonCard key={p.id} pokemon={p} />)}
      </ul>
      {!loading && result.total === 0 && <p>No Pokémon match. Try another name or type.</p>}

      {!loading && result.pages > 1 && (
        <nav aria-label="Pages" className="pages">
          <button disabled={result.page === 1} onClick={() => update("page", result.page - 1)}>Previous</button>
          <span>Page {result.page} of {result.pages}</span>
          <button disabled={result.page === result.pages} onClick={() => update("page", result.page + 1)}>Next</button>
        </nav>
      )}
    </>
  );
}
