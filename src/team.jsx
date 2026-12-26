import { createContext, useContext, useEffect, useState } from "react";

const KEY = "pokedex.team.v1";
const TeamContext = createContext(null);

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!Array.isArray(saved)) return [];
    return saved.filter((p) => p && p.id && p.types && p.stats).slice(0, 6);
  } catch {
    return [];
  }
}

export function TeamProvider({ children }) {
  const [team, setTeam] = useState(load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(team)); } catch { /* storage blocked */ }
  }, [team]);

  function toggle(pokemon) {
    setTeam((t) => {
      if (t.some((m) => m.id === pokemon.id)) return t.filter((m) => m.id !== pokemon.id);
      return t.length < 6 ? [...t, pokemon] : t;
    });
  }

  function clear() {
    setTeam([]);
  }

  return <TeamContext.Provider value={{ team, toggle, clear }}>{children}</TeamContext.Provider>;
}

export const useTeam = () => useContext(TeamContext);
