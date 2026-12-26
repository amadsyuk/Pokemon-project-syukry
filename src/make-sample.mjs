
import { mkdir, writeFile } from "node:fs/promises";
const ids = [1,4,7,10,16,25,35,37,39,52,54,63,66,74,81,92,95,129,131,133,143,147,149,150,151];
await mkdir("public/art", { recursive: true });
const sample = [];
for (const id of ids) {
  const p = await (await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)).json();
  const img = await fetch(p.sprites.other["official-artwork"].front_default);
  await writeFile(`public/art/${id}.png`, Buffer.from(await img.arrayBuffer()));
  sample.push({ id, name: p.name, types: p.types.map((t) => t.type.name),
    stats: p.stats.map((s) => s.base_stat), art: `/art/${id}.png` });
}
await writeFile("src/sample.json", JSON.stringify(sample));
