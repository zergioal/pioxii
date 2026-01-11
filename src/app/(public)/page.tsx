import Link from "next/link";
import Carousel from "@/components/Carousel";
import { getLatestComunicado } from "@/data/comunicados";
import { INFRA_GALLERY } from "@/data/infra";

export default function HomePage() {
  const latest = getLatestComunicado();

  return (
    <section className="space-y-10">
      <header className="space-y-4">
        <p className="text-sm font-semibold text-pio-blue">Colegio PIO XII</p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Bienvenidos a nuestro sitio institucional
        </h1>
        <p className="max-w-2xl text-slate-700">
          ETAPA 1: UI/UX con datos simulados. En ETAPA 2 conectaremos Supabase
          sin rehacer componentes.
        </p>
      </header>

      <Carousel />

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 md:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Último comunicado</h2>
            <Link
              className="nav-link px-3 py-2 text-sm font-semibold text-slate-800 nav-link--light"
              href="/comunicados"
            >
              Ver todos →
            </Link>
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">
              {latest.category} · {latest.date}
            </p>
            <h3 className="mt-1 text-base font-semibold">{latest.title}</h3>
            <p className="mt-2 text-sm text-slate-700">{latest.excerpt}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold">Accesos rápidos</h2>
          <div className="mt-3 flex flex-col gap-2">
            <Link className="nav-link nav-link--light" href="/calendario-2026">
              Calendario 2026
            </Link>
            <Link className="nav-link nav-link--light" href="/plantel">
              Plantel
            </Link>
            <Link className="nav-link nav-link--light" href="/pago-mensualidad">
              Pago mensualidad
            </Link>
            <Link className="nav-link nav-link--light" href="/login">
              Acceder
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-lg font-semibold">Infraestructura</h2>
          <p className="text-sm text-slate-600">Galería (mock)</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INFRA_GALLERY.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="h-32 bg-slate-100">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="p-3">
                <div className="text-sm font-semibold">{item.title}</div>
                <div className="mt-1 text-xs text-slate-500">
                  {item.imageSrc}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </section>
  );
}
