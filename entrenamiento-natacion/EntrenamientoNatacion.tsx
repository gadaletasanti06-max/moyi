import React, { useMemo, useState } from 'react';

export function EntrenamientoNatacion() {
  const [records, setRecords] = useState([
    { id: 1, swimmer: 'Valentina Paz', stroke: 'Crol 100m', seconds: 58.42 },
    { id: 2, swimmer: 'Valentina Paz', stroke: 'Crol 100m', seconds: 57.15 },
    { id: 3, swimmer: 'Valentina Paz', stroke: 'Crol 100m', seconds: 59.04 },
  ]);
  const [newTime, setNewTime] = useState('56.80');

  const bestTime = useMemo(
    () => Math.min(...records.map((r) => r.seconds)),
    [records]
  );

  const addRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(newTime);
    if (Number.isNaN(parsed) || parsed <= 0) return;
    setRecords((prev) => [
      ...prev,
      { id: Date.now(), swimmer: 'Valentina Paz', stroke: 'Crol 100m', seconds: parsed },
    ]);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={addRecord} className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-700 font-medium">Valentina Paz · Crol 100m:</span>
        <input
          type="number"
          step="0.01"
          min="20"
          value={newTime}
          onChange={(e) => setNewTime(e.target.value)}
          className="w-28 px-3 py-1.5 text-sm font-mono tabular-nums border border-slate-300 rounded-md"
        />
        <span className="text-xs text-slate-500">seg</span>
        <button
          type="submit"
          className="px-4 py-1.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md cursor-pointer"
        >
          Registrar tiempo
        </button>
      </form>

      <div className="divide-y divide-slate-200 border-t border-slate-200">
        {records.map((r, idx) => {
          const isBest = r.seconds === bestTime;
          return (
            <div
              key={r.id}
              className={`flex items-center justify-between py-2 px-2 text-sm ${
                isBest ? 'bg-blue-50 text-blue-950 font-semibold' : 'text-slate-700'
              }`}
            >
              <span>
                Toma #{idx + 1} · {r.stroke}
              </span>
              <span className="font-mono tabular-nums">
                {r.seconds.toFixed(2)}s {isBest ? '— Mejor marca histórica' : ''}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
