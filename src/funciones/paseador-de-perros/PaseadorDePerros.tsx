import { useState } from 'react';

export function PaseadorDePerros() {
  const [shift, setShift] = useState<'Mañana (09:00)' | 'Tarde (16:00)'>('Mañana (09:00)');
  const routes = {
    'Mañana (09:00)': [
      { dog: 'Rocco (Golden)', address: 'Av. Libertador 2410' },
      { dog: 'Lola (Beagle)', address: 'Calle Aráoz 1185' },
    ],
    'Tarde (16:00)': [
      { dog: 'Milo (Mestizo)', address: 'Gorriti 4520' },
      { dog: 'Nina (Caniche)', address: 'Honduras 4890' },
    ],
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {(['Mañana (09:00)', 'Tarde (16:00)'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setShift(s)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              shift === s ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="divide-y divide-slate-200 border-t border-slate-200">
        {routes[shift].map((item) => (
          <div key={item.dog} className="flex justify-between py-2 text-sm">
            <span className="font-medium text-slate-900">{item.dog}</span>
            <span className="text-slate-600">{item.address}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
