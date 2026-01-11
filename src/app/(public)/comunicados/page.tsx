"use client";

import { useMemo, useState } from "react";
import ComunicadoCard from "@/components/ComunicadoCard";
import { Comunicado } from "@/data/comunicados";
import {
  createComunicado,
  filterComunicados,
  seedComunicados,
  sortComunicados,
  SortMode,
} from "@/services/mock/comunicados";

export default function ComunicadosPage() {
  const [list, setList] = useState<Comunicado[]>(() => seedComunicados());
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("newest");

  // modal simple (sin componente extra para no aumentar archivos)
  const [open, setOpen] = useState<Comunicado | null>(null);

  // form mock
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<Comunicado["category"]>("General");
  const [author, setAuthor] = useState("Dirección");

  const filtered = useMemo(() => {
    const a = filterComunicados(list, query);
    return sortComunicados(a, sort);
  }, [list, query, sort]);

  const canPublish =
    title.trim().length >= 5 &&
    excerpt.trim().length >= 10 &&
    content.trim().length >= 20;

  function onPublish(e: React.FormEvent) {
    e.preventDefault();
    if (!canPublish) return;

    setList((prev) =>
      createComunicado(prev, { title, excerpt, content, category, author })
    );

    setTitle("");
    setExcerpt("");
    setContent("");
    setCategory("General");
  }

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold text-pio-blue">Comunicados</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Noticias y avisos institucionales
        </h1>
        <p className="max-w-2xl text-slate-700">
          UI tipo blog con búsqueda, orden y publicación simulada (mock).
        </p>
      </header>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <label className="w-full">
            <span className="sr-only">Buscar</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por título, autor, categoría..."
              className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm outline-none focus:border-pio-blue"
            />
          </label>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm font-semibold text-slate-700">Orden:</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortMode)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="newest">Más recientes</option>
            <option value="oldest">Más antiguos</option>
            <option value="title_az">Título A-Z</option>
          </select>
        </div>
      </div>

      {/* Form mock */}
      <form
        onSubmit={onPublish}
        className="rounded-2xl border border-slate-200 bg-white p-5"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">Publicar (mock)</h2>
          <span className="text-xs font-semibold text-slate-500">
            No guarda en DB (ETAPA 1)
          </span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="space-y-1">
            <span className="text-sm font-semibold text-slate-700">Título</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm focus:border-pio-blue outline-none"
              placeholder="Ej: Reunión general..."
            />
          </label>

          <label className="space-y-1">
            <span className="text-sm font-semibold text-slate-700">Autor</span>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm focus:border-pio-blue outline-none"
              placeholder="Ej: Dirección"
            />
          </label>

          <label className="space-y-1 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">
              Resumen
            </span>
            <input
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm focus:border-pio-blue outline-none"
              placeholder="Resumen breve (sale en la tarjeta)"
            />
          </label>

          <label className="space-y-1 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">
              Contenido
            </span>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-28 w-full rounded-xl border border-slate-300 px-4 py-2 text-sm focus:border-pio-blue outline-none"
              placeholder="Texto completo del comunicado..."
            />
          </label>

          <label className="space-y-1">
            <span className="text-sm font-semibold text-slate-700">
              Categoría
            </span>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as Comunicado["category"])
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="General">General</option>
              <option value="Académico">Académico</option>
              <option value="Administrativo">Administrativo</option>
            </select>
          </label>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={!canPublish}
              className={[
                "inline-flex w-full items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold",
                canPublish
                  ? "bg-pio-blue text-white hover:opacity-95"
                  : "bg-slate-200 text-slate-500 cursor-not-allowed",
              ].join(" ")}
            >
              Publicar
            </button>
          </div>
        </div>
      </form>

      {/* List */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((c) => (
          <ComunicadoCard key={c.id} item={c} onOpen={setOpen} />
        ))}
      </div>

      {/* Modal simple */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/45 p-4">
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {open.category} · {open.date} · {open.author}
                </p>
                <h3 className="mt-1 text-xl font-semibold">{open.title}</h3>
              </div>
              <button
                onClick={() => setOpen(null)}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
              >
                Cerrar
              </button>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-700">
              {open.content}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
