import { useEffect, useState } from "react";
import { getIndex, getPokemon, getTypeIds } from "./api.js";
import { queryList } from "./query.js";
import sample from "./sample.json";

// Loads one page of Pokémon. Returns null while loading.
export function usePokemonList(source, search, type, sort, page, onError) {
  const [result, setResult] = useState(null);

  // This text changes whenever the user asks for something different.
  const request = [source, search, type, sort, page].join("|");

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const options = { q: search, sort: sort, page: page };

    async function loadSample() {
      const list = sample.filter((p) => type === "" || p.types.includes(type));
      const found = queryList(list, options);
      setResult({ ...found, request });
    }

    async function loadLive() {
      try {
        let list = await getIndex(signal);

        if (type !== "") {
          const ids = await getTypeIds(type, signal);
          list = list.filter((p) => ids.includes(p.id));
        }

        const found = queryList(list, options);

        // Download the details for just the 12 on this page.
        const items = await Promise.all(found.items.map((p) => getPokemon(p.id, signal)));

        if (!signal.aborted) {
          setResult({ ...found, items, request });
        }
      } catch {
        if (!signal.aborted) {
          onError();
        }
      }
    }

    if (source === "sample") {
      loadSample();
    } else {
      loadLive();
    }

    // Cancel the old request if the user changes something.
    return () => controller.abort();
  }, [request]);

  // Ignore results that belong to an older request.
  if (result === null || result.request !== request) {
    return null;
  }
  return result;
}
