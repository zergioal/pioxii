"use client";

import { useMemo, useState } from "react";
import Modal from "@/components/Modal";
import { CALENDAR_2026, MONTHS_ES, CalendarEvent } from "@/data/calendario2026";

function pad2(n: number) {
  return n.toString().padStart(2, "0");
}

function ymd(year: number, monthIndex: number, day: number) {
  return `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
}

function startWeekday(year: number, monthIndex: number) {
  // 0=Dom ... 6=Sab (JS)
  return new Date(year, monthIndex, 1).getDay();
}

function daysInMonth(year: number, monthIndex: number) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function weekdayLabel(i: number) {
  return ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"][i];
}

function tagBadge(tag: CalendarEvent["tag"]) {
  const base =
    "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold";
  if (tag === "Académico") return `${base} bg-pio-blue/10 text-pio-blue`;
  if (tag === "Administrativo") return `${base} bg-slate-200 text-slate-800`;
  if (tag === "Cívico") return `${base} bg-pio-yellow/45 text-slate-900`;
  return `${base} bg-emerald-100 text-emerald-800`;
}

export default function Calendario2026Page() {
  const year = 2026;
  const [monthIndex, setMonthIndex] = useState(1); // Febrero default
  const [selected, setSelected] = useState<CalendarEvent | null>(null);

  const monthDays = daysInMonth(year, monthIndex);
  const offset = startWeekday(year, monthIndex);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const e of CALENDAR_2026) {
      const arr = map.get(e.date) ?? [];
      arr.push(e);
      map.set(e.date, arr);
    }
    return map;
  }, []);

  const cells = useMemo(() => {
    const total = 42; // 6 semanas x 7
    const arr: { day?: number; date?: string }[] = [];
    for (let i = 0; i < total; i++) {
      const day = i - offset + 1;
      if (day >= 1 && day <= monthDays) {
        arr.push({ day, date: ymd(year, monthIndex, day) });
      } else {
        arr.push({});
      }
    }
    return arr;
  }, [offset, monthDays, monthIndex]);

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold text-pio-blue">Calendario</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Calendario 2026
        </h1>
        <p className="max-w-2xl text-slate-700">
          Vista mensual con selector de mes y actividades (mock). Clic en una
          actividad para ver detalle.
        </p>
      </header>

      {/* Selector */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-slate-700">Mes:</span>
          <select
            value={monthIndex}
            onChange={(e) => setMonthIndex(Number(e.target.value))}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {MONTHS_ES.map((m, i) => (
              <option key={m} value={i}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="text-sm font-semibold text-slate-700">
          {MONTHS_ES[monthIndex]} {year}
        </div>
      </div>

      {/* Week labels */}
      <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-600">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="rounded-xl bg-slate-50 py-2">
            {weekdayLabel(i)}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-2">
        {cells.map((cell, idx) => {
          const date = cell.date;
          const events = date ? eventsByDate.get(date) ?? [] : [];
          const isEmpty = !cell.day;

          return (
            <div
              key={idx}
              className={[
                "min-h-24 rounded-2xl border border-slate-200 bg-white p-2",
                isEmpty ? "opacity-40" : "hover:shadow-md transition-shadow",
              ].join(" ")}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">
                  {cell.day ?? ""}
                </span>
                {events.length > 0 && (
                  <span className="text-[10px] font-semibold text-slate-500">
                    {events.length}
                  </span>
                )}
              </div>

              <div className="mt-2 space-y-1">
                {events.slice(0, 2).map((e) => (
                  <button
                    key={e.id}
                    onClick={() => setSelected(e)}
                    className="w-full rounded-xl bg-slate-50 px-2 py-1 text-left text-[11px] font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    {e.title}
                  </button>
                ))}

                {events.length > 2 && (
                  <div className="text-[10px] font-semibold text-slate-500">
                    +{events.length - 2} más
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      <Modal
        title={selected ? selected.title : "Detalle"}
        open={!!selected}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={tagBadge(selected.tag)}>{selected.tag}</span>
              <span className="text-sm font-semibold text-slate-700">
                {selected.date}
                {selected.time ? ` · ${selected.time}` : ""}
              </span>
              {selected.location && (
                <span className="text-sm text-slate-600">
                  · {selected.location}
                </span>
              )}
            </div>

            <p className="text-sm leading-6 text-slate-700">
              {selected.description}
            </p>

            <div className="rounded-2xl bg-slate-50 p-4 text-xs text-slate-600">
              Mock: En ETAPA 2 esto saldrá de Supabase y tendrá CRUD real.
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
