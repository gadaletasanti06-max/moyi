import React, { useState } from 'react';

export function EscuelaDeIdiomas() {
  const [exams, setExams] = useState([
    { id: 1, subject: 'Inglés B2', date: '2026-12-18', time: '18:00', room: 'Aula 101' },
    { id: 2, subject: 'Francés A2', date: '2026-12-18', time: '18:00', room: 'Aula 102' },
  ]);
  const [subject, setSubject] = useState('Alemán B1');
  const [room, setRoom] = useState('Aula 101');
  const [time, setTime] = useState('18:00');
  const [msg, setMsg] = useState<string | null>(null);

  const assignExam = (e: React.FormEvent) => {
    e.preventDefault();
    const date = '2026-12-18';
    const collision = exams.some((x) => x.date === date && x.time === time && x.room === room);
    if (collision) {
      setMsg(`Conflicto físico: ${room} ya tiene un examen asignado el ${date} a las ${time}.`);
      return;
    }
    setExams((prev) => [...prev, { id: Date.now(), subject, date, time, room }]);
    setMsg(`Mesa asignada: ${subject} en ${room} (${time}).`);
  };

  return (
    <div className="space-y-3">
      <form onSubmit={assignExam} className="grid grid-cols-1 sm:grid-cols-4 gap-2">
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="px-3 py-1.5 text-sm border border-slate-300 rounded-md"
        />
        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="px-3 py-1.5 text-sm font-mono border border-slate-300 rounded-md"
        >
          <option value="18:00">18:00</option>
          <option value="20:00">20:00</option>
        </select>
        <select
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          className="px-3 py-1.5 text-sm border border-slate-300 rounded-md"
        >
          <option value="Aula 101">Aula 101</option>
          <option value="Aula 102">Aula 102</option>
          <option value="Aula 103">Aula 103</option>
        </select>
        <button
          type="submit"
          className="px-3 py-1.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md cursor-pointer"
        >
          Asignar mesa
        </button>
      </form>
      {msg && <p className="text-xs font-medium text-slate-700">{msg}</p>}
      <div className="divide-y divide-slate-200 border-t border-slate-200">
        {exams.map((ex) => (
          <div key={ex.id} className="flex justify-between py-2 text-sm">
            <span className="font-medium">{ex.subject}</span>
            <span className="font-mono text-xs text-slate-600">
              {ex.date} · {ex.time} · {ex.room}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
