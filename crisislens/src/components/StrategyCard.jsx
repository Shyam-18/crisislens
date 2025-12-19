export default function StrategyCard({
  name,
  casualties,
  treated,
  explanation,
  description,
  active
}) {
  return (
    <div
      className={`p-4 rounded-xl border transition-all ${
        active
          ? "border-green-500 bg-slate-900 shadow-lg"
          : "border-slate-700 bg-slate-900"
      }`}
    >
      <h3 className="font-bold text-lg mb-1">{name}</h3>

      <p className="text-sm text-slate-300 mb-2">
        <span className="font-semibold">Idea:</span> {description.idea}
      </p>

      <p className="text-xs text-green-400">✔ {description.good}</p>
      <p className="text-xs text-red-400 mb-2">✖ {description.bad}</p>

      <p className="text-red-300 font-semibold mt-2">
        Casualties: {casualties}
      </p>

      <p className="text-xs text-slate-400">
        Treating: {treated.length ? treated.join(", ") : "None"}
      </p>

      {!explanation && (
        <div className="mt-3 text-xs italic text-slate-500">
          ⏸ Strategy finished
        </div>
      )}

      {explanation && (
        <div className="mt-3 p-2 bg-black/40 border border-slate-700 rounded text-xs italic text-slate-300">
          🧠 {explanation}
        </div>
      )}

    </div>
  );
}
