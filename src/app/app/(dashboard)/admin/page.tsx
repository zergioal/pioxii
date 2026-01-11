import StatCard from "@/components/StatCard";
import SimpleTable from "@/components/SimpleTable";
import { ADMIN } from "@/data/dashboardMock";

export default function AdminDashboard() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-800">
            Admin · Demo
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Panel Admin
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Resumen institucional (mock)
          </p>
        </div>

        <div className="rounded-2xl bg-pio-yellow/45 px-4 py-3 text-xs font-semibold text-slate-900">
          ETAPA 1: UI
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <StatCard
          label={ADMIN.stats[0].label}
          value={ADMIN.stats[0].value}
          hint={ADMIN.stats[0].hint}
          tone="blue"
        />
        <StatCard
          label={ADMIN.stats[1].label}
          value={ADMIN.stats[1].value}
          hint={ADMIN.stats[1].hint}
          tone="yellow"
        />
        <StatCard
          label={ADMIN.stats[2].label}
          value={ADMIN.stats[2].value}
          hint={ADMIN.stats[2].hint}
          tone="slate"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Estado del sistema</h2>
          <SimpleTable
            columns={[
              { key: "item", header: "Ítem" },
              { key: "value", header: "Valor" },
            ]}
            rows={ADMIN.system}
          />
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Auditoría (mock)</h2>
          <SimpleTable
            columns={[
              { key: "action", header: "Acción" },
              { key: "date", header: "Fecha" },
              { key: "actor", header: "Actor" },
            ]}
            rows={ADMIN.audit}
          />
        </div>
      </div>
    </section>
  );
}
