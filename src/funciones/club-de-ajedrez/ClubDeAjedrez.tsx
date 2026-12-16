import { useState } from 'react';

export function ClubDeAjedrez() {
  const members = [
    { name: 'Esteban Ríos', elo: 1840, paid: true },
    { name: 'Luciana Méndez', elo: 1620, paid: false },
    { name: 'Federico Acosta', elo: 2015, paid: true },
    { name: 'Nadia Suárez', elo: 1490, paid: false },
  ];
  const [filter, setFilter] = useState<'all' | 'paid' | 'owed'>('all');

  const visible = members.filter((m) =>
    filter === 'all' ? true : filter === 'paid' ? m.paid : !m.paid
  );

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5">
        {[
          { key: 'all', label: 'Todos' },
          { key: 'paid', label: 'Cuota al día' },
          { key: 'owed', label: 'Cuota adeudada' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key as 'all' | 'paid' | 'owed')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              filter === tab.key ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="divide-y divide-slate-200 border-t border-slate-200">
        {visible.map((m) => (
          <div key={m.name} className="flex items-center justify-between py-2 text-sm">
            <span className="font-medium text-slate-900">{m.name}</span>
            <span className="font-mono tabular-nums text-xs text-slate-600">
              ELO {m.elo} · {m.paid ? 'Paga' : 'Adeudada'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
