export function createSimulation(strategyFn, scenario) {
  const zones = JSON.parse(JSON.stringify(scenario.zones));
  let time = 0;

  const crisisFactorMap = {
    Earthquake: 1.3,
    Flood: 1.0,
    "Urban Fire": 1.4,
    "Hospital Overload": 0.7,
    "Civil Unrest": 0.9
  };

  const crisisFactor = crisisFactorMap[scenario.type] ?? 1.0;

  function step() {
    if (time >= scenario.duration) {
      return {
        done: true,
        time,
        zones,
        treated: [],
        explanation: ""
      };
    }

    /* =======================
       STRATEGY DECISION
    ======================= */
    const ordered = strategyFn(zones);
    const treated = ordered.slice(0, 2);

    /* =======================
       EXPLANATION (KEY PART)
    ======================= */
    let explanation = "";

    const name = strategyFn.name.toLowerCase();

    if (name.includes("greedy")) {
      explanation =
        "Prioritized zones with highest severity: " +
        treated.map(z => `${z.id} (sev ${z.severity})`).join(", ");
    }

    if (name.includes("fastest")) {
      explanation =
        "Selected zones that can be stabilized fastest: " +
        treated.map(z => `${z.id} (pop ${z.population})`).join(", ");
    }

    if (name.includes("optimized")) {
      explanation =
        "Balanced severity, population, and neglect time: " +
        treated
          .map(
            z =>
              `${z.id} (sev ${z.severity}, untreated ${z.untreatedTime})`
          )
          .join(", ");
    }

    if (name.includes("random")) {
      explanation =
        "Randomly selected zones: " +
        treated.map(z => z.id).join(", ");
    }

    /* =======================
       APPLY TREATMENT
    ======================= */
    treated.forEach(zone => {
      zone.severity = Math.max(1, zone.severity - 0.3);
      zone.untreatedTime = Math.max(0, zone.untreatedTime - 2);
    });

    /* =======================
       CASUALTY MODEL
    ======================= */
    zones.forEach(zone => {
      zone.untreatedTime++;

      // Population pressure (bounded)
      const populationPressure = Math.sqrt(zone.population / 1000);

      // Risk score
      const risk =
        zone.severity *
        (1 + zone.untreatedTime / 15) *
        populationPressure *
        crisisFactor;

      // Convert to probability
      const probability = Math.min(0.25, risk * 0.015);

      // Stochastic casualties
      let casualtiesThisMinute = 0;
      if (Math.random() < probability) casualtiesThisMinute++;
      if (Math.random() < probability / 2) casualtiesThisMinute++;

      zone.casualties += casualtiesThisMinute;
    });

    time++;

    return {
      done: false,
      time,
      zones,
      treated,
      explanation
    };
  }

  return { step };
}
