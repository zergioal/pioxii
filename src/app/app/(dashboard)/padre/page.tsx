import StatCard from "@/components/StatCard";
import SimpleTable from "@/components/SimpleTable";
import { PADRE } from "@/data/dashboardMock";

export default function PadreDashboard() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center rounded-full bg-pio-yellow/45 px-3 py-1 text-xs font-semibold text-slate-900">
            Padre/Madre · Demo
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Panel del Padre
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {PADRE.student.name} · {PADRE.student.course}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-600">
          ETAPA 1: UI con datos simulados
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <StatCard
          label={PADRE.stats[0].label}
          value={PADRE.stats[0].value}
          hint={PADRE.stats[0].hint}
          tone="blue"
        />
        <StatCard
          label={PADRE.stats[1].label}
          value={PADRE.stats[1].value}
          hint={PADRE.stats[1].hint}
          tone="yellow"
        />
        <StatCard
          label={PADRE.stats[2].label}
          value={PADRE.stats[2].value}
          hint={PADRE.stats[2].hint}
          tone="slate"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-semibold">Calificaciones (mock)</h2>
          <SimpleTable
            caption="Tabla de materias y puntajes"
            columns={[
              { key: "subject", header: "Materia" },
              { key: "score", header: "Puntaje" },
              { key: "status", header: "Estado" },
            ]}
            rows={PADRE.grades}
          />
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Alertas</h2>
          <div className="space-y-3">
            {PADRE.alerts.map((a) => (
              <div
                key={a.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="text-xs font-semibold text-slate-500">
                  {a.level}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">
                  {a.title}
                </div>
                <div className="mt-1 text-sm text-slate-600">{a.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
