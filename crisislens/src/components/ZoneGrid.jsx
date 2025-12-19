export default function ZoneGrid({ zones }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {zones.map(zone => (
        <div
          key={zone.id}
          className="p-4 rounded-xl bg-slate-800 border border-slate-700"
        >
          <h3 className="font-bold">{zone.id}</h3>
          <p className="text-sm text-slate-400">
            Population: {zone.population}
          </p>

          <div className="mt-2">
            <div className="text-sm">Severity</div>
            <div className="w-full bg-slate-700 rounded h-2">
              <div
                className="h-2 rounded bg-red-500 transition-all"
                style={{ width: `${zone.severity * 10}%` }}
              />
            </div>
          </div>

          <p className="mt-2 text-red-400 text-sm">
            Casualties: {zone.casualties}
          </p>
        </div>
      ))}
    </div>
  );
}
