export function generateScenario() {
  const crisisTypes = [
    "Urban Fire",
    "Flood",
    "Earthquake",
    "Hospital Overload",
    "Civil Unrest"
  ];

  const zones = Array.from({ length: rand(5, 8) }, (_, i) => ({
    id: `Zone-${i + 1}`,
    population: rand(500, 2500),
    severity: rand(3, 10),
    spreadRate: randFloat(0.1, 0.4),
    untreatedTime: 0,
    casualties: 0
  }));

  return {
    type: randomPick(crisisTypes),
    zones,
    duration: 60
  };
}

const rand = (a, b) => Math.floor(Math.random() * (b - a) + a);
const randFloat = (a, b) => Math.random() * (b - a) + a;
const randomPick = arr => arr[Math.floor(Math.random() * arr.length)];
