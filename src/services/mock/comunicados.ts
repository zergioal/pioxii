import { COMUNICADOS, Comunicado } from "@/data/comunicados";

/**
 * Mock “service layer”.
 * En ETAPA 2 aquí se conectará Supabase (misma interfaz).
 */

export type CreateComunicadoInput = {
  title: string;
  excerpt: string;
  content: string;
  category: Comunicado["category"];
  author: string;
};

function genId() {
  return "c-" + Math.random().toString(16).slice(2, 8);
}

export function seedComunicados(): Comunicado[] {
  // devolvemos una copia para no mutar el array original
  return [...COMUNICADOS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function createComunicado(
  list: Comunicado[],
  input: CreateComunicadoInput
): Comunicado[] {
  const newItem: Comunicado = {
    id: genId(),
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    content: input.content.trim(),
    category: input.category,
    author: input.author.trim() || "Autor",
    date: new Date().toISOString().slice(0, 10),
  };

  return [newItem, ...list];
}

export function filterComunicados(list: Comunicado[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return list;

  return list.filter((c) => {
    return (
      c.title.toLowerCase().includes(q) ||
      c.excerpt.toLowerCase().includes(q) ||
      c.content.toLowerCase().includes(q) ||
      c.author.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  });
}

export type SortMode = "newest" | "oldest" | "title_az";

export function sortComunicados(list: Comunicado[], mode: SortMode) {
  const copy = [...list];
  if (mode === "newest") return copy.sort((a, b) => (a.date < b.date ? 1 : -1));
  if (mode === "oldest") return copy.sort((a, b) => (a.date > b.date ? 1 : -1));
  return copy.sort((a, b) => a.title.localeCompare(b.title));
}
