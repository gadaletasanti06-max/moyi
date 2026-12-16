import { useState } from 'react';

export function SalonDeFiestas() {
  const weekends = [
    { date: 'Sáb 19 Dic', day: 'Sábado' },
    { date: 'Dom 20 Dic', day: 'Domingo' },
    { date: 'Sáb 26 Dic', day: 'Sábado' },
    { date: 'Dom 27 Dic', day: 'Domingo' },
    { date: 'Sáb 02 Ene', day: 'Sábado' },
    { date: 'Dom 03 Ene', day: 'Domingo' },
    { date: 'Sáb 09 Ene', day: 'Sábado' },
    { date: 'Dom 10 Ene', day: 'Domingo' },
  ];
  const [reserved, setReserved] = useState<string[]>(['Sáb 19 Dic', 'Sáb 26 Dic', 'Dom 03 Ene']);

  const toggleDate = (date: string) => {
    setReserved((prev) =>
      prev.includes(date) ? prev.filter((d) => d !== date) : [...prev, date]
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span>Filtro activo: solo sábados y domingos</span>
        <span className="font-mono tabular-nums">
          Disponibles: {weekends.length - reserved.length} / {weekends.length}
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {weekends.map((w) => {
          const isReserved = reserved.includes(w.date);
          return (
            <button
              key={w.date}
              type="button"
              onClick={() => toggleDate(w.date)}
              className={`p-3 text-left rounded-md border transition-colors cursor-pointer ${
                isReserved
                  ? 'bg-red-50 border-red-200 text-red-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <div className="text-xs font-mono tabular-nums font-medium">{w.date}</div>
              <div className="text-xs mt-1">{isReserved ? 'Reservado' : 'Disponible'}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
