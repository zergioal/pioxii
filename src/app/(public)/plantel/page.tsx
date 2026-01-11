import { ADMINISTRATIVOS, DIRECTORA, DOCENTES } from "@/data/plantel";

function PersonCard({ name, area }: { name: string; area?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 hover:shadow-lg transition-shadow">
      <div className="text-sm font-semibold text-slate-900">{name}</div>
      {area && <div className="mt-1 text-sm text-slate-600">{area}</div>}
    </div>
  );
}

export default function PlantelPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold text-pio-blue">Comunidad</p>
        <h1 className="text-3xl font-semibold tracking-tight">Plantel</h1>
        <p className="max-w-2xl text-slate-700">
          Conoce a nuestro equipo docente y administrativo. (UI mock — se
          ajustará con datos reales.)
        </p>
      </header>

      {/* Hero / foto central */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="h-52 bg-slate-100">
          <img
            src="/assets/plantel-hero.jpg"
            alt="Plantel del Colegio PIO XII"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="p-5">
          <div className="inline-flex items-center rounded-full bg-pio-yellow/35 px-3 py-1 text-xs font-semibold text-slate-900">
            Equipo PIO XII
          </div>
          <h2 className="mt-2 text-xl font-semibold">
            Compromiso, formación y acompañamiento
          </h2>
          <p className="mt-2 text-sm text-slate-700">
            Nuestro plantel trabaja por una educación integral con valores,
            disciplina y excelencia académica.
          </p>
        </div>
      </div>

      {/* Directora */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="h-64 bg-slate-100">
            <img
              src={DIRECTORA.photoSrc ?? "/assets/directora.jpg"}
              alt={`Foto de ${DIRECTORA.name}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-2">
          <p className="text-xs font-semibold text-slate-500">Autoridad</p>
          <h2 className="mt-1 text-xl font-semibold">{DIRECTORA.name}</h2>
          <p className="mt-1 text-sm font-semibold text-pio-blue">
            {DIRECTORA.area}
          </p>

          <p className="mt-4 text-sm leading-6 text-slate-700">
            {DIRECTORA.bio}
          </p>

          <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-xs text-slate-600">
            Tip: puedes cambiar la foto reemplazando el archivo en
            /public/assets/directora.jpg
          </div>
        </div>
      </div>

      {/* Docentes + Administrativos */}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Plantel docente</h3>
            <span className="text-xs font-semibold text-slate-500">
              {DOCENTES.length} integrantes
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {DOCENTES.map((p) => (
              <PersonCard key={p.id} name={p.name} area={p.area} />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Administrativos</h3>
            <span className="text-xs font-semibold text-slate-500">
              {ADMINISTRATIVOS.length} integrantes
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ADMINISTRATIVOS.map((p) => (
              <PersonCard key={p.id} name={p.name} area={p.area} />
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
