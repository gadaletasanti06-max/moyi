import { useState } from 'react';

export function TallerMecanico() {
  const [filters, setFilters] = useState(14);
  const [oilLiters, setOilLiters] = useState(42);

  const logRepair = () => {
    if (filters < 1 || oilLiters < 4) return;
    setFilters((f) => f - 1);
    setOilLiters((o) => o - 4);
  };

  const restock = () => {
    setFilters((f) => f + 5);
    setOilLiters((o) => o + 20);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-3">
        <div>
          <p className="text-xs text-slate-500">Filtros disponibles</p>
          <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {filters} u.
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Aceite sintético disponible</p>
          <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {oilLiters} L
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={logRepair}
          disabled={filters < 1 || oilLiters < 4}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-md cursor-pointer"
        >
          Consumo por service (-1 filtro, -4 L)
        </button>
        <button
          type="button"
          onClick={restock}
          className="px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
        >
          Registrar entrada (+5 filtros, +20 L)
        </button>
      </div>
    </div>
  );
}
