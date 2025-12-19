export function greedyStrategy(zones) {
  return [...zones].sort((a, b) => b.severity - a.severity);
}

export function greedyExplain(zones, chosen) {
  return `Picked zones with highest severity: ${chosen
    .map(z => `${z.id} (sev ${z.severity})`)
    .join(", ")}`;
}
