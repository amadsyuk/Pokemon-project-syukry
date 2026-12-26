
const API = "https://pokeapi.co/api/v2";


const saved = new Map();

export async function get(path, signal) {
  if (saved.has(path)) {
    return saved.get(path);
  }

  
  const timeout = AbortSignal.timeout(8000);
  const response = await fetch(API + path, {
    signal: AbortSignal.any([signal, timeout]),
  });

  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }

  const data = await response.json();
  saved.set(path, data);
  return data;
}


function getIdFromUrl(url) {
  const parts = url.split("/");
  return Number(parts[parts.length - 2]);
}


export async function getIndex(signal) {
  const data = await get("/pokemon?limit=1025", signal);
  return data.results.map((item) => ({ id: getIdFromUrl(item.url), name: item.name }));
}


export async function getTypeIds(type, signal) {
  const data = await get("/type/" + type, signal);
  return data.pokemon.map((entry) => getIdFromUrl(entry.pokemon.url));
}


export async function getPokemon(id, signal) {
  const data = await get("/pokemon/" + id, signal);
  return {
    id: data.id,
    name: data.name,
    height: data.height / 10, // metres
    weight: data.weight / 10, // kilograms
    abilities: data.abilities.map((item) => item.ability.name),
    speciesPath: data.species.url.replace(API, ""),
    types: data.types.map((item) => item.type.name),
    stats: data.stats.map((item) => item.base_stat),
    art: data.sprites.other["official-artwork"].front_default,
  };
}
