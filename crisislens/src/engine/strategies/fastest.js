export function fastestStrategy(zones) {
  return [...zones].sort(
    (a, b) => a.population / a.severity - b.population / b.severity
  );
}

export function fastestExplain(zones, chosen) {
  return `Chose zones with fastest stabilization: ${chosen
    .map(z => `${z.id} (pop ${z.population})`)
    .join(", ")}`;
}
