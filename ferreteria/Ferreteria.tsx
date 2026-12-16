import { useState } from 'react';

export function Ferreteria() {
  const [items, setItems] = useState([
    { sku: 'Autoperforante 8x1"', qty: 120 },
    { sku: 'Madera 6x1.5"', qty: 85 },
  ]);

  const updateQty = (idx: number, delta: number) => {
    setItems((prev) =>
      prev.map((it, i) => (i === idx ? { ...it, qty: Math.max(0, it.qty + delta) } : it))
    );
  };

  return (
    <div className="divide-y divide-slate-200">
      {items.map((it, i) => (
        <div key={it.sku} className="flex items-center justify-between py-2.5 text-sm">
          <span className="font-medium text-slate-900">{it.sku}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateQty(i, -10)}
              className="px-2.5 py-1 text-xs font-mono border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
            >
              -10
            </button>
            <span className="w-16 text-center font-mono tabular-nums font-semibold">
              {it.qty} u.
            </span>
            <button
              type="button"
              onClick={() => updateQty(i, 10)}
              className="px-2.5 py-1 text-xs font-mono border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
            >
              +10
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
