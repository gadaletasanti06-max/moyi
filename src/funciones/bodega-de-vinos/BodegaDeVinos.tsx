import { useState } from 'react';

export function BodegaDeVinos() {
  const [barrels, setBarrels] = useState([
    { id: 'B-01', full: true },
    { id: 'B-02', full: true },
    { id: 'B-03', full: false },
    { id: 'B-04', full: true },
    { id: 'B-05', full: false },
    { id: 'B-06', full: true },
  ]);

  const fullCount = barrels.filter((b) => b.full).length;
  const emptyCount = barrels.length - fullCount;

  const toggleBarrel = (id: string) => {
    setBarrels((prev) => prev.map((b) => (b.id === id ? { ...b, full: !b.full } : b)));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums border-b border-slate-200 pb-2">
        <span>Llenas: {fullCount}</span>
        <span>Vacías: {emptyCount}</span>
        <span>Total: {barrels.length}</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {barrels.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => toggleBarrel(b.id)}
            className={`p-2.5 text-center rounded-md border cursor-pointer transition-colors ${
              b.full
                ? 'bg-slate-900 border-slate-900 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <div className="text-xs font-mono font-semibold">{b.id}</div>
            <div className="text-xs mt-1">{b.full ? 'Llena' : 'Vacía'}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
