import { useState } from 'react';

export function BibliotecaComunitaria() {
  const [loans, setLoans] = useState([
    {
      bookId: 'LIB-014',
      title: 'Rayuela',
      member: 'Ana Beltrán',
      checkout: '2026-12-01',
      due: '2026-12-15',
      returned: false,
    },
    {
      bookId: 'LIB-089',
      title: 'Ficciones',
      member: 'Pedro Ibarra',
      checkout: '2026-12-05',
      due: '2026-12-19',
      returned: false,
    },
  ]);

  const toggleReturn = (bookId: string) => {
    setLoans((prev) =>
      prev.map((l) => (l.bookId === bookId ? { ...l, returned: !l.returned } : l))
    );
  };

  return (
    <div className="divide-y divide-slate-200">
      {loans.map((l) => (
        <div key={l.bookId} className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-sm">
          <div>
            <p className="font-medium text-slate-900">
              <span className="font-mono text-slate-500 mr-2">{l.bookId}</span>
              {l.title}
            </p>
            <p className="text-xs text-slate-600 font-mono tabular-nums mt-0.5">
              Socio: {l.member} · Retiro: {l.checkout} · Límite: {l.due}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleReturn(l.bookId)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
              l.returned
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {l.returned ? 'Devuelto (marcar en préstamo)' : 'En préstamo (registrar devolución)'}
          </button>
        </div>
      ))}
    </div>
  );
}
