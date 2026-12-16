import { useState } from 'react';

export function ComplejoDePadel() {
  const courts = ['Cancha 1', 'Cancha 2', 'Cancha 3'];
  const slots = ['18:00', '19:30', '21:00'];
  const [booked, setBooked] = useState<string[]>(['Cancha 1-19:30', 'Cancha 2-18:00']);

  const toggle = (key: string) => {
    setBooked((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
            <th className="py-2 pr-3">Horario</th>
            {courts.map((c) => (
              <th key={c} className="py-2 px-2">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {slots.map((s) => (
            <tr key={s}>
              <td className="py-2 pr-3 font-mono tabular-nums text-slate-700">{s}</td>
              {courts.map((c) => {
                const key = `${c}-${s}`;
                const isBooked = booked.includes(key);
                return (
                  <td key={key} className="py-1.5 px-2">
                    <button
                      type="button"
                      onClick={() => toggle(key)}
                      className={`w-full py-1.5 px-2 text-xs font-medium rounded-md border cursor-pointer transition-colors ${
                        isBooked
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-blue-50 hover:border-blue-300'
                      }`}
                    >
                      {isBooked ? 'Reservada' : 'Libre'}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
