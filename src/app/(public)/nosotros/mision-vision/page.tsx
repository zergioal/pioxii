export default function MisionVisionPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold text-pio-blue">Nosotros</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Misión y Visión
        </h1>
        <p className="max-w-2xl text-slate-700">
          Declaración institucional (mock) para definir propósito y horizonte
          del Colegio PIO XII.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-pio-blue/10 px-3 py-1 text-xs font-semibold text-pio-blue">
            Misión
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-700">
            Formar estudiantes íntegros, con excelencia académica, valores
            humanos y compromiso social, promoviendo una educación que inspire
            pensamiento crítico, responsabilidad y servicio.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-pio-yellow/35 px-3 py-1 text-xs font-semibold text-slate-900">
            Visión
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-700">
            Ser una comunidad educativa referente por su calidad, innovación
            pedagógica y formación en valores, integrando tecnología y
            acompañamiento cercano para el desarrollo pleno del estudiante.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Valores</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["Respeto", "Responsabilidad", "Solidaridad", "Excelencia"].map(
            (v) => (
              <div
                key={v}
                className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-800"
              >
                {v}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
