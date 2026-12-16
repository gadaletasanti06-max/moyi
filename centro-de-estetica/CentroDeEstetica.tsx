import { useState } from 'react';

export function CentroDeEstetica() {
  const services = [
    { name: 'Manicuría semipermanente', duration: '45 min', specialist: 'Laura Vega' },
    { name: 'Masaje descontracturante', duration: '60 min', specialist: 'Diego Molina' },
  ];
  const busySlots: Record<string, string[]> = {
    'Laura Vega': ['10:00', '14:00'],
    'Diego Molina': ['11:00', '16:00'],
  };

  const [serviceIdx, setServiceIdx] = useState(0);
  const [slot, setSlot] = useState('10:00');
  const selected = services[serviceIdx];
  const isOccupied = busySlots[selected.specialist].includes(slot);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Tipo de servicio</label>
          <select
            value={serviceIdx}
            onChange={(e) => setServiceIdx(Number(e.target.value))}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md"
          >
            {services.map((s, i) => (
              <option key={s.name} value={i}>
                {s.name} ({s.duration})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Horario solicitado</label>
          <select
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-md"
          >
            {['10:00', '11:00', '14:00', '15:00', '16:00'].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        className={`px-3 py-2.5 text-sm rounded-md border ${
          isOccupied
            ? 'bg-red-50 border-red-200 text-red-900'
            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
        }`}
      >
        Especialista asignado: <strong>{selected.specialist}</strong> · Duración:{' '}
        <span className="font-mono">{selected.duration}</span> · Estado:{' '}
        <strong>{isOccupied ? 'No disponible en este horario' : 'Disponible para reservar'}</strong>
      </div>
    </div>
  );
}
