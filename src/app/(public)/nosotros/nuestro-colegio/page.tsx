export default function NuestroColegioPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold text-pio-blue">Nosotros</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Nuestro Colegio
        </h1>
        <p className="max-w-2xl text-slate-700">
          Espacios, propuesta educativa y vida institucional. (Mock — se
          reemplazará por contenido real.)
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-2">
          <h2 className="text-lg font-semibold">¿Qué nos caracteriza?</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Un enfoque formativo que combina disciplina, cercanía,
            acompañamiento académico y actividades que fortalecen habilidades
            para la vida. Buscamos un entorno seguro, respetuoso y exigente.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              {
                t: "Acompañamiento",
                d: "Seguimiento y comunicación con familias.",
              },
              { t: "Formación", d: "Valores, convivencia y liderazgo." },
              { t: "Academia", d: "Rigor + hábitos de estudio." },
              { t: "Tecnología", d: "Uso responsable y productivo." },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl bg-slate-50 p-4">
                <div className="text-sm font-semibold text-slate-900">
                  {x.t}
                </div>
                <div className="mt-1 text-sm text-slate-700">{x.d}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-semibold">Galería</h3>
          <div className="mt-3 space-y-3">
            {[
              "/assets/infra1.jpg",
              "/assets/infra2.jpg",
              "/assets/infra3.jpg",
            ].map((src) => (
              <div
                key={src}
                className="rounded-2xl border border-dashed border-slate-300 p-4 text-xs text-slate-500"
              >
                Placeholder: {src}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
