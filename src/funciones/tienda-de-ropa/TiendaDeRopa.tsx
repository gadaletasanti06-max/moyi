import { useState } from 'react';

export function TiendaDeRopa() {
  const [matrix, setMatrix] = useState([
    { garment: 'Remera Básica', size: 'S', color: 'Negro', qty: 4 },
    { garment: 'Remera Básica', size: 'M', color: 'Negro', qty: 0 },
    { garment: 'Remera Básica', size: 'L', color: 'Blanco', qty: 2 },
    { garment: 'Remera Básica', size: 'M', color: 'Blanco', qty: 0 },
  ]);

  const missing = matrix.filter((m) => m.qty === 0);

  const toggleZero = (idx: number) => {
    setMatrix((prev) =>
      prev.map((m, i) => (i === idx ? { ...m, qty: m.qty === 0 ? 3 : 0 } : m))
    );
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {matrix.map((m, i) => (
          <button
            key={`${m.size}-${m.color}`}
            type="button"
            onClick={() => toggleZero(i)}
            className={`p-2.5 text-left rounded-md border cursor-pointer ${
              m.qty === 0
                ? 'bg-red-50 border-red-200 text-red-900'
                : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            <div className="text-xs font-medium">
              Talle {m.size} · {m.color}
            </div>
            <div className="text-sm font-mono tabular-nums mt-1">Stock: {m.qty}</div>
          </button>
        ))}
      </div>
      <div className="border-t border-slate-200 pt-2.5 text-xs text-slate-700">
        <strong>Faltantes detectados (stock = 0):</strong>{' '}
        {missing.length === 0
          ? 'Ninguno'
          : missing.map((m) => `${m.garment} (${m.size}, ${m.color})`).join(' · ')}
      </div>
    </div>
  );
}
