import React, { useState } from 'react';
import { AlertTriangle, Check } from 'lucide-react';

export function ClinicaDental() {
  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'Lucía Fernández', date: '2026-12-16', time: '09:00' },
    { id: 2, patient: 'Martín Sosa', date: '2026-12-16', time: '10:30' },
    { id: 3, patient: 'Camila Gómez', date: '2026-12-17', time: '11:00' },
  ]);
  const [patient, setPatient] = useState('');
  const [date, setDate] = useState('2026-12-16');
  const [time, setTime] = useState('09:00');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'error'; msg: string } | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient.trim()) {
      setFeedback({ type: 'error', msg: 'Ingresá el nombre del paciente.' });
      return;
    }
    const conflict = appointments.some((a) => a.date === date && a.time === time);
    if (conflict) {
      setFeedback({
        type: 'error',
        msg: `Registro bloqueado: el horario ${date} a las ${time} ya está ocupado.`,
      });
      return;
    }
    setAppointments((prev) => [...prev, { id: Date.now(), patient: patient.trim(), date, time }]);
    setPatient('');
    setFeedback({ type: 'ok', msg: `Turno confirmado para ${date} a las ${time}.` });
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input
          type="text"
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
          placeholder="Nombre del paciente"
          className="sm:col-span-2 px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          {['09:00', '10:30', '11:00', '14:00', '15:30'].map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="sm:col-span-4 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
        >
          Validar y agendar turno
        </button>
      </form>

      {feedback && (
        <div
          className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md border ${
            feedback.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {feedback.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          ) : (
            <Check className="w-4 h-4 shrink-0" />
          )}
          <span>{feedback.msg}</span>
        </div>
      )}

      <div className="border-t border-slate-200 pt-3">
        <p className="text-xs font-medium text-slate-500 mb-2">Turnos registrados</p>
        <div className="divide-y divide-slate-100">
          {appointments.map((a) => (
            <div key={a.id} className="flex items-center justify-between py-2 text-sm">
              <span className="font-medium text-slate-800">{a.patient}</span>
              <span className="font-mono tabular-nums text-slate-600">
                {a.date} · {a.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
