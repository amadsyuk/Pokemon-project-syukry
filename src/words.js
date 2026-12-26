// PokéAPI writes "solar-power". We show "solar power".
export function words(text) {
  return text.replaceAll("-", " ");
}
