import { useState } from 'react';

export function EstudioFotografico() {
  const MAX_PER_DAY = 3;
  const [sessions, setSessions] = useState(['Familia Gómez (09:30)', 'Familia Vera (12:00)']);
  const [family, setFamily] = useState('Familia Díaz (15:30)');
  const full = sessions.length >= MAX_PER_DAY;

  const addSession = () => {
    if (full || !family.trim()) return;
    setSessions((prev) => [...prev, family.trim()]);
    setFamily('');
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-600">Cupo diario de recién nacidos</span>
        <span className="font-mono tabular-nums font-semibold">
          {sessions.length} / {MAX_PER_DAY} sesiones
        </span>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={family}
          onChange={(e) => setFamily(e.target.value)}
          disabled={full}
          placeholder="Apellido de familia y horario"
          className="flex-1 px-3 py-1.5 text-sm border border-slate-300 rounded-md disabled:bg-slate-100"
        />
        <button
          type="button"
          onClick={addSession}
          disabled={full}
          className="px-4 py-1.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 rounded-md cursor-pointer"
        >
          {full ? 'Cupo completo' : 'Agendar sesión'}
        </button>
        {full && (
          <button
            type="button"
            onClick={() => setSessions(['Familia Gómez (09:30)', 'Familia Vera (12:00)'])}
            className="px-3 py-1.5 text-xs border border-slate-300 rounded-md cursor-pointer"
          >
            Reiniciar
          </button>
        )}
      </div>
      <ul className="text-sm text-slate-700 space-y-1">
        {sessions.map((s, i) => (
          <li key={i} className="font-mono text-xs">
            0{i + 1}. {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
