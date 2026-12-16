import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export function TiendaDeportiva() {
  const [stock, setStock] = useState(24);
  const [qty, setQty] = useState(1);
  const [log, setLog] = useState<string[]>(['Stock inicial verificado: 24 unidades']);

  const registerMove = (delta: number) => {
    const next = stock + delta;
    if (next < 0) {
      setLog((prev) => ['Operación rechazada: stock insuficiente para la venta.', ...prev.slice(0, 3)]);
      return;
    }
    setStock(next);
    const label = delta > 0 ? `Ingreso (+${delta})` : `Venta (${delta})`;
    setLog((prev) => [`${label} → Saldo: ${next} pelotas`, ...prev.slice(0, 3)]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
        <div>
          <p className="text-xs text-slate-500">Pelotas de fútbol N° 5 en depósito</p>
          <p className="text-3xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
            {stock} <span className="text-sm font-sans font-normal text-slate-500">unidades</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500" htmlFor="sim2-qty">
            Cantidad:
          </label>
          <input
            id="sim2-qty"
            type="number"
            min={1}
            max={50}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
            className="w-16 px-2 py-1.5 text-sm font-mono tabular-nums border border-slate-300 rounded-md"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => registerMove(qty)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Registrar ingreso
        </button>
        <button
          type="button"
          onClick={() => registerMove(-qty)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
        >
          <Minus className="w-4 h-4" /> Registrar venta
        </button>
      </div>

      <div className="border-t border-slate-200 pt-3">
        <p className="text-xs font-medium text-slate-500 mb-1.5">Últimos movimientos</p>
        <ul className="space-y-1 text-xs font-mono text-slate-600">
          {log.map((entry, idx) => (
            <li key={idx}>{entry}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
