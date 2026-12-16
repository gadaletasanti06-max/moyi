import { useState } from 'react';

export function EstudioDePiano() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Sofía Martínez',
      pieces: [
        { title: 'Minueto en Sol Mayor (Bach)', progress: 90, status: 'Dominada' },
        { title: 'Para Elisa (Beethoven)', progress: 45, status: 'En práctica' },
      ],
    },
    {
      id: 2,
      name: 'Tomás Quiroga',
      pieces: [
        { title: 'Claro de Luna 1° Mov.', progress: 30, status: 'Lectura inicial' },
        { title: 'Vals Op. 64 N° 2 (Chopin)', progress: 70, status: 'En práctica' },
      ],
    },
  ]);
  const [selectedId, setSelectedId] = useState(1);

  const active = students.find((s) => s.id === selectedId) ?? students[0];

  const updateProgress = (pieceTitle: string, nextVal: number) => {
    const status =
      nextVal >= 85 ? 'Dominada' : nextVal >= 35 ? 'En práctica' : 'Lectura inicial';
    setStudents((prev) =>
      prev.map((s) =>
        s.id !== active.id
          ? s
          : {
              ...s,
              pieces: s.pieces.map((p) =>
                p.title === pieceTitle ? { ...p, progress: nextVal, status } : p
              ),
            }
      )
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 border-b border-slate-200 pb-3">
        {students.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              s.id === active.id
                ? 'bg-blue-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="divide-y divide-slate-200">
        {active.pieces.map((piece) => (
          <div key={piece.title} className="py-3 space-y-2">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-900">{piece.title}</span>
              <span className="text-xs font-mono tabular-nums text-slate-600 whitespace-nowrap">
                {piece.status} · {piece.progress}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={piece.progress}
              onChange={(e) => updateProgress(piece.title, Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
