import { useMemo, useState } from 'react';

export function Restaurante() {
  const TOTAL_TABLES = 6;
  const [tablesLeft, setTablesLeft] = useState(3);
  const [diners, setDiners] = useState(4);
  const [date, setDate] = useState('2026-12-18'); // Viernes

  const isFriday = useMemo(() => {
    const [y, m, d] = date.split('-').map(Number);
    if (!y || !m || !d) return false;
    return new Date(y, m - 1, d).getDay() === 5;
  }, [date]);

  const bookTable = () => {
    if (!isFriday || tablesLeft <= 0) return;
    setTablesLeft((t) => t - 1);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="px-3 py-1.5 text-sm font-mono border border-slate-300 rounded-md"
        />
        <input
          type="number"
          min={1}
          max={8}
          value={diners}
          onChange={(e) => setDiners(Number(e.target.value) || 2)}
          className="px-3 py-1.5 text-sm font-mono border border-slate-300 rounded-md"
        />
        <button
          type="button"
          onClick={bookTable}
          disabled={!isFriday || tablesLeft <= 0}
          className="px-4 py-1.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 rounded-md cursor-pointer"
        >
          Reservar mesa
        </button>
      </div>
      <div className="text-xs text-slate-700">
        {!isFriday ? (
          <span className="text-red-700 font-medium">
            Fecha rechazada: este formulario admite únicamente cenas de día viernes.
          </span>
        ) : (
          <span className="font-mono tabular-nums">
            Viernes válido · Mesas disponibles: {tablesLeft} / {TOTAL_TABLES} (para {diners}{' '}
            comensales)
          </span>
        )}
      </div>
    </div>
  );
}
