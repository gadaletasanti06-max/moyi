import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export function ViveroBotanico() {
  const [plants, setPlants] = useState([
    { name: 'Monstera Deliciosa', count: 6 },
    { name: 'Lavanda Dentata', count: 3 },
    { name: 'Ficus Lyrata', count: 8 },
  ]);

  const adjust = (idx: number, delta: number) => {
    setPlants((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, count: Math.max(0, p.count + delta) } : p))
    );
  };

  return (
    <div className="divide-y divide-slate-200">
      {plants.map((p, idx) => {
        const urgent = p.count < 5;
        return (
          <div key={p.name} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
            <div>
              <p className="text-sm font-medium text-slate-900">{p.name}</p>
              <p className={`text-xs ${urgent ? 'text-red-700 font-medium' : 'text-slate-500'}`}>
                {urgent
                  ? 'Reposición urgente (stock menor a 5 unidades)'
                  : 'Stock normal (5 o más unidades)'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => adjust(idx, -1)}
                className="w-8 h-8 inline-flex items-center justify-center border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                aria-label={`Restar ${p.name}`}
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center font-mono tabular-nums text-sm font-semibold">
                {p.count}
              </span>
              <button
                type="button"
                onClick={() => adjust(idx, 1)}
                className="w-8 h-8 inline-flex items-center justify-center border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                aria-label={`Sumar ${p.name}`}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
