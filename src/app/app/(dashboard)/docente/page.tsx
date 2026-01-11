import StatCard from "@/components/StatCard";
import SimpleTable from "@/components/SimpleTable";
import { DOCENTE } from "@/data/dashboardMock";

export default function DocenteDashboard() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center rounded-full bg-pio-blue/10 px-3 py-1 text-xs font-semibold text-pio-blue">
            Docente · Demo
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Panel del Docente
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {DOCENTE.teacher.name} · {DOCENTE.teacher.area}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-600">
          ETAPA 1: UI con datos simulados
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <StatCard
          label={DOCENTE.stats[0].label}
          value={DOCENTE.stats[0].value}
          hint={DOCENTE.stats[0].hint}
          tone="blue"
        />
        <StatCard
          label={DOCENTE.stats[1].label}
          value={DOCENTE.stats[1].value}
          hint={DOCENTE.stats[1].hint}
          tone="yellow"
        />
        <StatCard
          label={DOCENTE.stats[2].label}
          value={DOCENTE.stats[2].value}
          hint={DOCENTE.stats[2].hint}
          tone="slate"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-semibold">Cursos (mock)</h2>
          <SimpleTable
            caption="Avance de módulos por curso"
            columns={[
              { key: "course", header: "Curso" },
              { key: "progress", header: "Avance" },
              { key: "note", header: "Observación" },
            ]}
            rows={DOCENTE.courses}
          />
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Tareas</h2>
          <SimpleTable
            caption="Pendientes del docente"
            columns={[
              { key: "task", header: "Tarea" },
              { key: "due", header: "Fecha" },
              { key: "status", header: "Estado" },
            ]}
            rows={DOCENTE.tasks}
          />
        </div>
      </div>
    </section>
  );
}
