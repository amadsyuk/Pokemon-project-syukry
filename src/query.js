export const PAGE_SIZE = 12;
export const TYPES = "normal fire water electric grass ice fighting poison ground flying psychic bug rock ghost dragon dark steel fairy".split(" ");

export function queryList(list, { q, sort, page }) {
  const term = q.trim().toLowerCase().replace(/^#/, "");
  const found = list.filter((p) =>
    /^\d+$/.test(term) ? p.id === Number(term) : p.name.includes(term));
  found.sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : a.id - b.id));
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page || 1), pages);
  return {
    total: found.length,
    pages,
    page: current,
    items: found.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
  };
}
