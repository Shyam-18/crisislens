import { simulate } from "./simulator";

export function compareStrategies(scenario, strategies) {
  return strategies.map(s => ({
    name: s.name,
    casualties: simulate(s.fn, scenario)
  }));
}
