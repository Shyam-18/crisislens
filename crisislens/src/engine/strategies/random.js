export function randomStrategy(zones) {
  return [...zones].sort(() => Math.random() - 0.5);
}

export function randomExplain(_, chosen) {
  return `Randomly selected zones: ${chosen.map(z => z.id).join(", ")}`;
}
