import { useEffect, useState, useRef } from "react";
import { generateScenario } from "./engine/scenarioGenerator";
import { createSimulation } from "./engine/simulator";

import { greedyStrategy } from "./engine/strategies/greedy";
import { fastestStrategy } from "./engine/strategies/fastest";
import { optimizedStrategy } from "./engine/strategies/optimized";
import { randomStrategy } from "./engine/strategies/random";

import ZoneGrid from "./components/ZoneGrid";
import StrategyCard from "./components/StrategyCard";

/* =======================
   SCENARIO
======================= */
const baseScenario = generateScenario();

/* =======================
   STRATEGIES
======================= */
const strategyDefs = [
  { name: "Greedy Severity First", fn: greedyStrategy },
  { name: "Fastest Resolution", fn: fastestStrategy },
  { name: "Risk-Weighted Optimization", fn: optimizedStrategy },
  { name: "Random Baseline", fn: randomStrategy }
];

/* =======================
   STRATEGY EXPLANATIONS
======================= */
const strategyDescriptions = {
  "Greedy Severity First": {
    idea: "Rushes immediately to the most critical zones.",
    good: "Reduces visible danger quickly.",
    bad: "Quiet zones may be ignored until too late."
  },
  "Fastest Resolution": {
    idea: "Focuses on zones that can be stabilized fastest.",
    good: "Clears small problems efficiently.",
    bad: "May neglect large or high-risk areas."
  },
  "Risk-Weighted Optimization": {
    idea: "Balances severity, population, and neglect over time.",
    good: "Prevents long-term damage accumulation.",
    bad: "Initial response may appear slower."
  },
  "Random Baseline": {
    idea: "Makes decisions without any logic.",
    good: "Acts as a comparison baseline.",
    bad: "Highly inefficient and unpredictable."
  }
};

/* =======================
   CRISIS SITUATIONS
======================= */
const crisisSituations = {
  Earthquake: `
A major earthquake has caused structural damage across the city.
People are trapped, infrastructure is unstable, and emergency teams
must prioritize the most dangerous zones quickly.

Severity represents structural instability and immediate danger.
Untreated zones risk collapses and delayed rescues.
`,

  Flood: `
Severe flooding has submerged multiple city zones.
Water levels rise gradually, cutting off access to essential services
and evacuations.

Severity represents flood depth and urgency.
Ignoring zones leads to slow but continuous civilian harm.
`,

  "Urban Fire": `
A fast-spreading urban fire is threatening residential and industrial areas.
Fire intensity grows rapidly if not contained early.

Severity represents fire intensity.
Untreated zones can escalate quickly and spread damage to nearby areas.
`,

  "Hospital Overload": `
Hospitals across the city are overwhelmed due to a sudden surge in patients.
Resources such as beds, staff, and equipment are limited.

Severity represents operational stress on hospitals.
Even treated zones still experience some casualties due to capacity limits.
`,

  "Civil Unrest": `
Widespread civil unrest has broken out across multiple zones.
Emergency services are stretched thin due to crowd violence and instability.

Severity represents volatility and risk of escalation.
Neglected zones can deteriorate rapidly into large-scale incidents.
`
};

const crisisThemes = {
  Earthquake: {
    bg: "linear-gradient(135deg, rgba(31,41,51,0.85), rgba(0,0,0,0.85))",
    accent: "text-yellow-400",
    icon: "🌍"
  },
  Flood: {
    bg: "linear-gradient(135deg, rgba(15,32,39,0.85), rgba(44,83,100,0.85))",
    accent: "text-blue-400",
    icon: "🌊"
  },
  "Urban Fire": {
    bg: "linear-gradient(135deg, rgba(58,28,28,0.85), rgba(0,0,0,0.85))",
    accent: "text-red-400",
    icon: "🔥"
  },
  "Hospital Overload": {
    bg: "linear-gradient(135deg, rgba(2,6,23,0.85), rgba(30,41,59,0.85))",
    accent: "text-green-400",
    icon: "🏥"
  },
  "Civil Unrest": {
    bg: "linear-gradient(135deg, rgba(17,24,39,0.85), rgba(31,41,51,0.85))",
    accent: "text-purple-400",
    icon: "🚨"
  }
};

/* =======================
   CRISIS VIDEOS
======================= */
const crisisVideos = {
  Earthquake: "/videos/earthquake.mp4",
  Flood: "/videos/flood.mp4",
  "Urban Fire": "/videos/fire.mp4",
  "Hospital Overload": "/videos/hospital.mp4",
  "Civil Unrest": "/videos/unrest.mp4"
};

/* =======================
   BACKGROUND VIDEO
======================= */
function BackgroundVideo({ src }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.4; // slow motion
    }
  }, [src]);

  if (!src) return null;

  return (
    <video
      ref={videoRef}
      className="fixed top-0 left-0 w-full h-full object-cover z-0"
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      style={{ opacity: 0.4 }}
    />
  );
}

export default function App() {
  const [time, setTime] = useState(0);
  const [selectedStrategy, setSelectedStrategy] = useState(null);

  const [states, setStates] = useState(() =>
    strategyDefs.map(s => ({
      name: s.name,
      description: strategyDescriptions[s.name],
      sim: createSimulation(s.fn, baseScenario),
      zones: JSON.parse(JSON.stringify(baseScenario.zones)),
      casualties: 0,
      treated: [],
      explanation: "",
      visitHistory: [],
      done: false
    }))
  );

  /* =======================
     LIVE SIMULATION LOOP
  ======================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setStates(prev =>
        prev.map(s => {
          if (s.done) return s;

          const result = s.sim.step();

          const totalCasualties = result.zones.reduce(
            (sum, z) => sum + z.casualties,
            0
          );

          return {
            ...s,
            zones: result.zones,
            casualties: totalCasualties,
            treated: result.treated.map(z => z.id),
            explanation: result.explanation,
            visitHistory: [
              ...s.visitHistory,
              {
                time: result.time,
                zones: result.treated.map(z => z.id)
              }
            ],
            done: result.done
          };
        })
      );

      setTime(t =>
        t < baseScenario.duration ? t + 1 : t
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative text-white">
      {/* 🎥 BACKGROUND VIDEO */}
      <BackgroundVideo src={crisisVideos[baseScenario.type]} />

      {/* CONTENT LAYER */}
      <div className="relative z-10 min-h-screen p-6 bg-black/60">
        <h1 className="text-3xl font-bold mb-1">🔥 CrisisLens</h1>

        <p className="mb-3 text-slate-300">
          Crisis Type: <b>{baseScenario.type}</b>
        </p>

        {/* SITUATION OVERVIEW */}
        <div className="mb-6 p-4 rounded-xl bg-black/40 border border-slate-700">
          <h3 className="font-semibold mb-2">🧭 Situation Overview</h3>
          <p className="text-sm text-slate-300 whitespace-pre-line">
            {crisisSituations[baseScenario.type]}
          </p>
        </div>

        <p className="mb-4 text-sm text-slate-400">
          ⏱ Time: {time} / {baseScenario.duration} minutes
        </p>

        {/* STRATEGY RACE */}
        <h2 className="text-xl font-semibold mb-3">
          Live Strategy Race
        </h2>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {states.map(s => (
            <StrategyCard
              key={s.name}
              name={s.name}
              casualties={s.casualties}
              treated={s.treated}
              explanation={s.explanation}
              description={s.description}
              active={selectedStrategy?.name === s.name}
              onClick={() =>
                setSelectedStrategy(
                  selectedStrategy?.name === s.name ? null : s
                )
              }
            />
          ))}
        </div>

        {/* DECISION PATH */}
        {selectedStrategy && (
          <div className="mb-8 p-4 bg-black/50 border border-slate-700 rounded-xl">
            <h3 className="font-semibold mb-2">
              🧭 Decision Path — {selectedStrategy.name}
            </h3>

            <ul className="text-sm text-slate-300 max-h-60 overflow-y-auto">
              {selectedStrategy.visitHistory.map((v, i) => (
                <li key={i}>
                  Minute {v.time} →{" "}
                  {v.zones.length
                    ? v.zones.join(", ")
                    : "No zones treated"}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ZONE GRID */}
        <h2 className="text-xl font-semibold mb-3">
          Zone State (Optimized Strategy)
        </h2>

        <ZoneGrid
          zones={
            states.find(
              s => s.name === "Risk-Weighted Optimization"
            ).zones
          }
        />
      </div>
    </div>
  );
}
