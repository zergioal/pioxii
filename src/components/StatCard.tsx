export default function StatCard({
  label,
  value,
  hint,
  tone = "blue",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "blue" | "yellow" | "slate";
}) {
  const toneCls =
    tone === "blue"
      ? "bg-pio-blue/10 text-pio-blue"
      : tone === "yellow"
      ? "bg-pio-yellow/45 text-slate-900"
      : "bg-slate-200 text-slate-800";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-slate-500">{label}</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            {value}
          </div>
          {hint && <div className="mt-1 text-sm text-slate-600">{hint}</div>}
        </div>
        <div
          className={`rounded-xl px-3 py-1 text-xs font-semibold ${toneCls}`}
        >
          {tone.toUpperCase()}
        </div>
      </div>
    </div>
  );
}
