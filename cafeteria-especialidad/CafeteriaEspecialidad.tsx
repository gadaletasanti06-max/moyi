import { useState } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export function CafeteriaEspecialidad() {
  const THRESHOLD = 4;
  const [bags, setBags] = useState(7);
  const [orderQty, setOrderQty] = useState(1);

  const placeOrder = () => {
    setBags((prev) => Math.max(0, prev - orderQty));
  };

  const isLow = bags <= THRESHOLD;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <p className="text-xs text-slate-500">Bolsas de café de especialidad (1 kg)</p>
          <p className="text-3xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
            {bags} <span className="text-sm font-sans font-normal text-slate-500">bolsas</span>
          </p>
        </div>
        <div className="text-right text-xs font-mono tabular-nums text-slate-500">
          Umbral mínimo: {THRESHOLD}
        </div>
      </div>

      {isLow && (
        <div className="flex items-center gap-2 px-3 py-2 text-sm bg-amber-50 border border-amber-300 text-amber-900 rounded-md">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            Alerta de reposición: quedan {bags} bolsas (umbral mínimo de {THRESHOLD} alcanzado).
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={orderQty}
          onChange={(e) => setOrderQty(Number(e.target.value))}
          className="px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-md"
        >
          <option value={1}>Pedido de 1 bolsa</option>
          <option value={2}>Pedido de 2 bolsas</option>
          <option value={3}>Pedido de 3 bolsas</option>
        </select>
        <button
          type="button"
          onClick={placeOrder}
          disabled={bags === 0}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-md cursor-pointer"
        >
          Confirmar pedido
        </button>
        <button
          type="button"
          onClick={() => setBags(10)}
          className="inline-flex items-center gap-1 px-3 py-2 text-sm text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reponer a 10
        </button>
      </div>
    </div>
  );
}
