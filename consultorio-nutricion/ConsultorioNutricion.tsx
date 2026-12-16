import { useState } from 'react';

export function ConsultorioNutricion() {
  const [blocks, setBlocks] = useState([
    { id: 'lun-09', label: 'Lun 09:00', patient: 'Carla Ruiz' },
    { id: 'lun-11', label: 'Lun 11:00', patient: '' },
    { id: 'mie-10', label: 'Mié 10:00', patient: 'Julián Pérez' },
    { id: 'vie-15', label: 'Vie 15:00', patient: '' },
  ]);
  const [nameInput, setNameInput] = useState('Mateo Díaz');

  const occupied = blocks.filter((b) => b.patient !== '').length;
  const pct = Math.round((occupied / blocks.length) * 100);

  const toggleBlock = (id: string) => {
    setBlocks((prev) =>
      prev.map((b) =>
        b.id !== id
          ? b
          : { ...b, patient: b.patient ? '' : nameInput.trim() || 'Paciente asignado' }
      )
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder="Paciente a asignar"
          className="px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md"
        />
        <span className="text-xs font-mono tabular-nums text-slate-600">
          Ocupación semanal: {pct}% ({occupied}/{blocks.length} bloques)
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {blocks.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => toggleBlock(b.id)}
            className={`p-2.5 text-left rounded-md border cursor-pointer ${
              b.patient
                ? 'bg-slate-900 border-slate-900 text-white'
                : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
            }`}
          >
            <div className="text-xs font-mono">{b.label}</div>
            <div className="text-sm font-medium mt-0.5 truncate">
              {b.patient || 'Disponible (clic para asignar)'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
