import { useEffect, useState } from "react";
import { get, getPokemon } from "./api.js";
import { words } from "./words.js";
import sample from "./sample.json";


export function usePokemonDetail(id) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function load() {
      try {
        
        const pokemon = await getPokemon(id, signal);
        const species = await get(pokemon.speciesPath, signal);

        let chain = null;
        if (species.evolution_chain) {
          const path = species.evolution_chain.url.split("/api/v2")[1];
          const evolution = await get(path, signal);
          chain = evolution.chain;
        }

        setData({ pokemon, species, chain });
      } catch {
        if (signal.aborted) return;
        setError(true);

        // Use the offline sample if this Pokémon is in it.
        const pokemon = sample.find((p) => p.id === id);
        if (pokemon) setData({ pokemon });
      }
    }

    load();
    return () => controller.abort();
  }, [id]);

 
  useEffect(() => {
    const name = data ? words(data.pokemon.name) : "Pokémon";
    document.title = name + " | Pokédex";
  }, [data]);

  return { data, error };
}
