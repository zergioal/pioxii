"use client";

import { Comunicado } from "@/data/comunicados";

export default function ComunicadoCard({
  item,
  onOpen,
}: {
  item: Comunicado;
  onOpen: (c: Comunicado) => void;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-500">
            {item.category} · {item.date}
          </p>
          <h3 className="mt-1 text-base font-semibold text-slate-900">
            {item.title}
          </h3>
          <p className="mt-2 text-sm text-slate-700">{item.excerpt}</p>
        </div>

        <span className="inline-flex items-center rounded-full bg-pio-blue/10 px-3 py-1 text-xs font-semibold text-pio-blue">
          {item.author}
        </span>
      </div>

      <button
        onClick={() => onOpen(item)}
        className="mt-4 inline-flex items-center justify-center rounded-xl bg-pio-blue px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
      >
        Leer más
      </button>
    </article>
  );
}
