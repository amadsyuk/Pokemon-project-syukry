export function sortRoster(records, order) {
  const sorted = [...records];

  if (order === "name-asc") {
    return sorted.sort((first, second) => first.name.localeCompare(second.name));
  }

  if (order === "name-desc") {
    return sorted.sort((first, second) => second.name.localeCompare(first.name));
  }

  return sorted;
}