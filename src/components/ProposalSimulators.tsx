import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check, Plus, Minus, RotateCcw } from 'lucide-react';

interface SimulatorProps {
  proposalId: number;
}

/* -------------------------------------------------------------------------- */
/* 1. Clínica dental — Validación fecha y hora contra turnos existentes       */
/* -------------------------------------------------------------------------- */
function Sim1Dental() {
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

/* -------------------------------------------------------------------------- */
/* 2. Tienda deportiva — Stock en tiempo real de pelotas de fútbol            */
/* -------------------------------------------------------------------------- */
function Sim2Sports() {
  const [stock, setStock] = useState(24);
  const [qty, setQty] = useState(1);
  const [log, setLog] = useState<string[]>([
    'Stock inicial verificado: 24 unidades',
  ]);

  const registerMove = (delta: number) => {
    const next = stock + delta;
    if (next < 0) {
      setLog((prev) => ['Operación rechazada: stock insuficiente para la venta.', ...prev.slice(0, 3)]);
      return;
    }
    setStock(next);
    const label = delta > 0 ? `Ingreso (+${delta})` : `Venta (${delta})`;
    setLog((prev) => [`${label} → Saldo: ${next} pelotas`, ...prev.slice(0, 3)]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
        <div>
          <p className="text-xs text-slate-500">Pelotas de fútbol N° 5 en depósito</p>
          <p className="text-3xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
            {stock} <span className="text-sm font-sans font-normal text-slate-500">unidades</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500" htmlFor="sim2-qty">
            Cantidad:
          </label>
          <input
            id="sim2-qty"
            type="number"
            min={1}
            max={50}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
            className="w-16 px-2 py-1.5 text-sm font-mono tabular-nums border border-slate-300 rounded-md"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => registerMove(qty)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Registrar ingreso
        </button>
        <button
          type="button"
          onClick={() => registerMove(-qty)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
        >
          <Minus className="w-4 h-4" /> Registrar venta
        </button>
      </div>

      <div className="border-t border-slate-200 pt-3">
        <p className="text-xs font-medium text-slate-500 mb-1.5">Últimos movimientos</p>
        <ul className="space-y-1 text-xs font-mono text-slate-600">
          {log.map((entry, idx) => (
            <li key={idx}>{entry}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Profesor de piano — Perfil de alumno + piezas y % de avance             */
/* -------------------------------------------------------------------------- */
function Sim3Piano() {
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

/* -------------------------------------------------------------------------- */
/* 4. Salón de fiestas — Filtro exclusivo de fines de semana                  */
/* -------------------------------------------------------------------------- */
function Sim4PartyHall() {
  const weekends = [
    { date: 'Sáb 19 Dic', day: 'Sábado' },
    { date: 'Dom 20 Dic', day: 'Domingo' },
    { date: 'Sáb 26 Dic', day: 'Sábado' },
    { date: 'Dom 27 Dic', day: 'Domingo' },
    { date: 'Sáb 02 Ene', day: 'Sábado' },
    { date: 'Dom 03 Ene', day: 'Domingo' },
    { date: 'Sáb 09 Ene', day: 'Sábado' },
    { date: 'Dom 10 Ene', day: 'Domingo' },
  ];
  const [reserved, setReserved] = useState<string[]>(['Sáb 19 Dic', 'Sáb 26 Dic', 'Dom 03 Ene']);

  const toggleDate = (date: string) => {
    setReserved((prev) =>
      prev.includes(date) ? prev.filter((d) => d !== date) : [...prev, date]
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span>Filtro activo: solo sábados y domingos</span>
        <span className="font-mono tabular-nums">
          Disponibles: {weekends.length - reserved.length} / {weekends.length}
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {weekends.map((w) => {
          const isReserved = reserved.includes(w.date);
          return (
            <button
              key={w.date}
              type="button"
              onClick={() => toggleDate(w.date)}
              className={`p-3 text-left rounded-md border transition-colors cursor-pointer ${
                isReserved
                  ? 'bg-red-50 border-red-200 text-red-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <div className="text-xs font-mono tabular-nums font-medium">{w.date}</div>
              <div className="text-xs mt-1">{isReserved ? 'Reservado' : 'Disponible'}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Cafetería — Descuento automático y alerta de umbral mínimo              */
/* -------------------------------------------------------------------------- */
function Sim5Coffee() {
  const THRESHOLD = 4;
  const [bags, setBags] = useState(7);
  const [orderQty, setOrderQty] = useState(1);

  const placeOrder = () => {
    setBags((prev) => Math.max(0, prev - orderQty));
  };

  const isLow = bags <= THRESHOLD;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <p className="text-xs text-slate-500">Bolsas de café de especialidad (1 kg)</p>
          <p className="text-3xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
            {bags} <span className="text-sm font-sans font-normal text-slate-500">bolsas</span>
          </p>
        </div>
        <div className="text-right text-xs font-mono tabular-nums text-slate-500">
          Umbral mínimo: {THRESHOLD}
        </div>
      </div>

      {isLow && (
        <div className="flex items-center gap-2 px-3 py-2 text-sm bg-amber-50 border border-amber-300 text-amber-900 rounded-md">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            Alerta de reposición: quedan {bags} bolsas (umbral mínimo de {THRESHOLD} alcanzado).
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={orderQty}
          onChange={(e) => setOrderQty(Number(e.target.value))}
          className="px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-md"
        >
          <option value={1}>Pedido de 1 bolsa</option>
          <option value={2}>Pedido de 2 bolsas</option>
          <option value={3}>Pedido de 3 bolsas</option>
        </select>
        <button
          type="button"
          onClick={placeOrder}
          disabled={bags === 0}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-md cursor-pointer"
        >
          Confirmar pedido
        </button>
        <button
          type="button"
          onClick={() => setBags(10)}
          className="inline-flex items-center gap-1 px-3 py-2 text-sm text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reponer a 10
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Entrenador de natación — Registro y resalte automático de mejor marca   */
/* -------------------------------------------------------------------------- */
function Sim6Swimming() {
  const [records, setRecords] = useState([
    { id: 1, swimmer: 'Valentina Paz', stroke: 'Crol 100m', seconds: 58.42 },
    { id: 2, swimmer: 'Valentina Paz', stroke: 'Crol 100m', seconds: 57.15 },
    { id: 3, swimmer: 'Valentina Paz', stroke: 'Crol 100m', seconds: 59.04 },
  ]);
  const [newTime, setNewTime] = useState('56.80');

  const bestTime = useMemo(
    () => Math.min(...records.map((r) => r.seconds)),
    [records]
  );

  const addRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(newTime);
    if (Number.isNaN(parsed) || parsed <= 0) return;
    setRecords((prev) => [
      ...prev,
      { id: Date.now(), swimmer: 'Valentina Paz', stroke: 'Crol 100m', seconds: parsed },
    ]);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={addRecord} className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-700 font-medium">Valentina Paz · Crol 100m:</span>
        <input
          type="number"
          step="0.01"
          min="20"
          value={newTime}
          onChange={(e) => setNewTime(e.target.value)}
          className="w-28 px-3 py-1.5 text-sm font-mono tabular-nums border border-slate-300 rounded-md"
        />
        <span className="text-xs text-slate-500">seg</span>
        <button
          type="submit"
          className="px-4 py-1.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md cursor-pointer"
        >
          Registrar tiempo
        </button>
      </form>

      <div className="divide-y divide-slate-200 border-t border-slate-200">
        {records.map((r, idx) => {
          const isBest = r.seconds === bestTime;
          return (
            <div
              key={r.id}
              className={`flex items-center justify-between py-2 px-2 text-sm ${
                isBest ? 'bg-blue-50 text-blue-950 font-semibold' : 'text-slate-700'
              }`}
            >
              <span>
                Toma #{idx + 1} · {r.stroke}
              </span>
              <span className="font-mono tabular-nums">
                {r.seconds.toFixed(2)}s {isBest ? '— Mejor marca histórica' : ''}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Centro de estética — Servicio + duración + disponibilidad especialista  */
/* -------------------------------------------------------------------------- */
function Sim7Aesthetics() {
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

/* -------------------------------------------------------------------------- */
/* 8. Vivero — Condición lógica < 5 para alerta de reposición urgente         */
/* -------------------------------------------------------------------------- */
function Sim8Nursery() {
  const [plants, setPlants] = useState([
    { name: 'Monstera Deliciosa', count: 6 },
    { name: 'Lavanda Dentata', count: 3 },
    { name: 'Ficus Lyrata', count: 8 },
  ]);

  const adjust = (idx: number, delta: number) => {
    setPlants((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, count: Math.max(0, p.count + delta) } : p))
    );
  };

  return (
    <div className="divide-y divide-slate-200">
      {plants.map((p, idx) => {
        const urgent = p.count < 5;
        return (
          <div key={p.name} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
            <div>
              <p className="text-sm font-medium text-slate-900">{p.name}</p>
              <p className={`text-xs ${urgent ? 'text-red-700 font-medium' : 'text-slate-500'}`}>
                {urgent
                  ? 'Reposición urgente (stock menor a 5 unidades)'
                  : 'Stock normal (5 o más unidades)'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => adjust(idx, -1)}
                className="w-8 h-8 inline-flex items-center justify-center border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                aria-label={`Restar ${p.name}`}
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center font-mono tabular-nums text-sm font-semibold">
                {p.count}
              </span>
              <button
                type="button"
                onClick={() => adjust(idx, 1)}
                className="w-8 h-8 inline-flex items-center justify-center border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                aria-label={`Sumar ${p.name}`}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Biblioteca comunitaria — Vínculo libro, socio, fechas y estado          */
/* -------------------------------------------------------------------------- */
function Sim9Library() {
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

/* -------------------------------------------------------------------------- */
/* 10. Complejo de pádel — Grilla cancha × franja horaria                     */
/* -------------------------------------------------------------------------- */
function Sim10Padel() {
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

/* -------------------------------------------------------------------------- */
/* 11. Taller mecánico — Entradas y consumos de filtros y litros de aceite    */
/* -------------------------------------------------------------------------- */
function Sim11Workshop() {
  const [filters, setFilters] = useState(14);
  const [oilLiters, setOilLiters] = useState(42);

  const logRepair = () => {
    if (filters < 1 || oilLiters < 4) return;
    setFilters((f) => f - 1);
    setOilLiters((o) => o - 4);
  };

  const restock = () => {
    setFilters((f) => f + 5);
    setOilLiters((o) => o + 20);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-3">
        <div>
          <p className="text-xs text-slate-500">Filtros disponibles</p>
          <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {filters} u.
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Aceite sintético disponible</p>
          <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
            {oilLiters} L
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={logRepair}
          disabled={filters < 1 || oilLiters < 4}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-md cursor-pointer"
        >
          Consumo por service (-1 filtro, -4 L)
        </button>
        <button
          type="button"
          onClick={restock}
          className="px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
        >
          Registrar entrada (+5 filtros, +20 L)
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. Nutricionista — Bloques horarios semanales y ocupación                 */
/* -------------------------------------------------------------------------- */
function Sim12Nutritionist() {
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

/* -------------------------------------------------------------------------- */
/* 13. Escuela de idiomas — Cruce de fecha, hora y aula                       */
/* -------------------------------------------------------------------------- */
function Sim13LanguageSchool() {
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

/* -------------------------------------------------------------------------- */
/* 14. Tienda de ropa — Matriz prenda × talle × color detectando cero         */
/* -------------------------------------------------------------------------- */
function Sim14Clothing() {
  const [matrix, setMatrix] = useState([
    { garment: 'Remera Básica', size: 'S', color: 'Negro', qty: 4 },
    { garment: 'Remera Básica', size: 'M', color: 'Negro', qty: 0 },
    { garment: 'Remera Básica', size: 'L', color: 'Blanco', qty: 2 },
    { garment: 'Remera Básica', size: 'M', color: 'Blanco', qty: 0 },
  ]);

  const missing = matrix.filter((m) => m.qty === 0);

  const toggleZero = (idx: number) => {
    setMatrix((prev) =>
      prev.map((m, i) => (i === idx ? { ...m, qty: m.qty === 0 ? 3 : 0 } : m))
    );
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {matrix.map((m, i) => (
          <button
            key={`${m.size}-${m.color}`}
            type="button"
            onClick={() => toggleZero(i)}
            className={`p-2.5 text-left rounded-md border cursor-pointer ${
              m.qty === 0
                ? 'bg-red-50 border-red-200 text-red-900'
                : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            <div className="text-xs font-medium">
              Talle {m.size} · {m.color}
            </div>
            <div className="text-sm font-mono tabular-nums mt-1">Stock: {m.qty}</div>
          </button>
        ))}
      </div>
      <div className="border-t border-slate-200 pt-2.5 text-xs text-slate-700">
        <strong>Faltantes detectados (stock = 0):</strong>{' '}
        {missing.length === 0
          ? 'Ninguno'
          : missing.map((m) => `${m.garment} (${m.size}, ${m.color})`).join(' · ')}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 15. Paseador de perros — Hoja de ruta agrupada por franja horaria          */
/* -------------------------------------------------------------------------- */
function Sim15DogWalker() {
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

/* -------------------------------------------------------------------------- */
/* 16. Estudio de fotografía — Límite máximo diario de sesiones               */
/* -------------------------------------------------------------------------- */
function Sim16PhotoStudio() {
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

/* -------------------------------------------------------------------------- */
/* 17. Ferretería — Tornillos por medida y tipo con alta/baja                 */
/* -------------------------------------------------------------------------- */
function Sim17Hardware() {
  const [items, setItems] = useState([
    { sku: 'Autoperforante 8x1"', qty: 120 },
    { sku: 'Madera 6x1.5"', qty: 85 },
  ]);

  const updateQty = (idx: number, delta: number) => {
    setItems((prev) =>
      prev.map((it, i) => (i === idx ? { ...it, qty: Math.max(0, it.qty + delta) } : it))
    );
  };

  return (
    <div className="divide-y divide-slate-200">
      {items.map((it, i) => (
        <div key={it.sku} className="flex items-center justify-between py-2.5 text-sm">
          <span className="font-medium text-slate-900">{it.sku}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateQty(i, -10)}
              className="px-2.5 py-1 text-xs font-mono border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
            >
              -10
            </button>
            <span className="w-16 text-center font-mono tabular-nums font-semibold">
              {it.qty} u.
            </span>
            <button
              type="button"
              onClick={() => updateQty(i, 10)}
              className="px-2.5 py-1 text-xs font-mono border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
            >
              +10
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 18. Club de ajedrez — Padrón con ELO y filtro por cuota                    */
/* -------------------------------------------------------------------------- */
function Sim18ChessClub() {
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

/* -------------------------------------------------------------------------- */
/* 19. Restaurante — Reservas exclusivas para viernes con cupo                */
/* -------------------------------------------------------------------------- */
function Sim19Restaurant() {
  const TOTAL_TABLES = 6;
  const [tablesLeft, setTablesLeft] = useState(3);
  const [diners, setDiners] = useState(4);
  const [date, setDate] = useState('2026-12-18'); // Viernes

  const isFriday = useMemo(() => {
    const [y, m, d] = date.split('-').map(Number);
    if (!y || !m || !d) return false;
    return new Date(y, m - 1, d).getDay() === 5;
  }, [date]);

  const bookTable = () => {
    if (!isFriday || tablesLeft <= 0) return;
    setTablesLeft((t) => t - 1);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="px-3 py-1.5 text-sm font-mono border border-slate-300 rounded-md"
        />
        <input
          type="number"
          min={1}
          max={8}
          value={diners}
          onChange={(e) => setDiners(Number(e.target.value) || 2)}
          className="px-3 py-1.5 text-sm font-mono border border-slate-300 rounded-md"
        />
        <button
          type="button"
          onClick={bookTable}
          disabled={!isFriday || tablesLeft <= 0}
          className="px-4 py-1.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 rounded-md cursor-pointer"
        >
          Reservar mesa
        </button>
      </div>
      <div className="text-xs text-slate-700">
        {!isFriday ? (
          <span className="text-red-700 font-medium">
            Fecha rechazada: este formulario admite únicamente cenas de día viernes.
          </span>
        ) : (
          <span className="font-mono tabular-nums">
            Viernes válido · Mesas disponibles: {tablesLeft} / {TOTAL_TABLES} (para {diners}{' '}
            comensales)
          </span>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 20. Bodega — Conmutación llena / vacía y conteo totalizado                 */
/* -------------------------------------------------------------------------- */
function Sim20Winery() {
  const [barrels, setBarrels] = useState([
    { id: 'B-01', full: true },
    { id: 'B-02', full: true },
    { id: 'B-03', full: false },
    { id: 'B-04', full: true },
    { id: 'B-05', full: false },
    { id: 'B-06', full: true },
  ]);

  const fullCount = barrels.filter((b) => b.full).length;
  const emptyCount = barrels.length - fullCount;

  const toggleBarrel = (id: string) => {
    setBarrels((prev) => prev.map((b) => (b.id === id ? { ...b, full: !b.full } : b)));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums border-b border-slate-200 pb-2">
        <span>Llenas: {fullCount}</span>
        <span>Vacías: {emptyCount}</span>
        <span>Total: {barrels.length}</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {barrels.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => toggleBarrel(b.id)}
            className={`p-2.5 text-center rounded-md border cursor-pointer transition-colors ${
              b.full
                ? 'bg-slate-900 border-slate-900 text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <div className="text-xs font-mono font-semibold">{b.id}</div>
            <div className="text-xs mt-1">{b.full ? 'Llena' : 'Vacía'}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

export const ProposalSimulator: React.FC<SimulatorProps> = ({ proposalId }) => {
  switch (proposalId) {
    case 1:
      return <Sim1Dental />;
    case 2:
      return <Sim2Sports />;
    case 3:
      return <Sim3Piano />;
    case 4:
      return <Sim4PartyHall />;
    case 5:
      return <Sim5Coffee />;
    case 6:
      return <Sim6Swimming />;
    case 7:
      return <Sim7Aesthetics />;
    case 8:
      return <Sim8Nursery />;
    case 9:
      return <Sim9Library />;
    case 10:
      return <Sim10Padel />;
    case 11:
      return <Sim11Workshop />;
    case 12:
      return <Sim12Nutritionist />;
    case 13:
      return <Sim13LanguageSchool />;
    case 14:
      return <Sim14Clothing />;
    case 15:
      return <Sim15DogWalker />;
    case 16:
      return <Sim16PhotoStudio />;
    case 17:
      return <Sim17Hardware />;
    case 18:
      return <Sim18ChessClub />;
    case 19:
      return <Sim19Restaurant />;
    case 20:
      return <Sim20Winery />;
    default:
      return null;
  }
};
