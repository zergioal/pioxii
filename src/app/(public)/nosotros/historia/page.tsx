export default function HistoriaPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold text-pio-blue">Nosotros</p>
        <h1 className="text-3xl font-semibold tracking-tight">Historia</h1>
        <p className="max-w-2xl text-slate-700">
          Una mirada a nuestra trayectoria y al compromiso con la formación
          integral. (Contenido mock — se ajustará con información real del
          colegio.)
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 md:col-span-2">
          <h2 className="text-lg font-semibold">Línea de tiempo</h2>
          <div className="mt-4 space-y-4">
            {[
              {
                year: "Fundación",
                text: "Inicio del proyecto educativo con enfoque humano y excelencia.",
              },
              {
                year: "Crecimiento",
                text: "Consolidación de niveles, fortalecimiento académico y pastoral.",
              },
              {
                year: "Actualidad",
                text: "Innovación pedagógica, tecnología educativa y comunidad activa.",
              },
            ].map((t) => (
              <div key={t.year} className="rounded-2xl bg-slate-50 p-4">
                <div className="text-xs font-semibold text-slate-500">
                  {t.year}
                </div>
                <div className="mt-1 text-sm text-slate-800">{t.text}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="text-lg font-semibold">Identidad</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>• Formación integral</li>
            <li>• Valores y convivencia</li>
            <li>• Excelencia académica</li>
            <li>• Comunidad y servicio</li>
          </ul>

          <div className="mt-5 rounded-2xl border border-dashed border-slate-300 p-4 text-xs text-slate-500">
            Placeholder: foto histórica / escudo / edificio antiguo
          </div>
        </aside>
      </div>
    </section>
  );
}
