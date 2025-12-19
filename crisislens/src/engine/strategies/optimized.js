export function optimizedStrategy(zones) {
  return [...zones].sort(
    (a, b) =>
      b.severity *
        Math.sqrt(b.population) *
        (1 + b.untreatedTime / 15) -
      a.severity *
        Math.sqrt(a.population) *
        (1 + a.untreatedTime / 15)
  );
}

export function optimizedExplain(zones, chosen) {
  return `Balanced severity, population & neglect: ${chosen
    .map(
      z =>
        `${z.id} (sev ${z.severity}, pop ${z.population}, untreated ${z.untreatedTime})`
    )
    .join(", ")}`;
}
