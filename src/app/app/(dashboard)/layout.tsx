import Link from "next/link";
import DemoLogoutButton from "@/components/DemoLogoutButton";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-pio flex h-16 items-center justify-between">
          <Link href="/" className="text-sm font-extrabold text-pio-blue">
            ← Volver al sitio
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
            >
              Cambiar rol
            </Link>

            <DemoLogoutButton
              goTo="/"
              label="Salir"
              className="rounded-xl bg-pio-blue px-3 py-2 text-sm font-semibold text-white hover:opacity-95"
            />
          </div>
        </div>
      </header>

      <div className="container-pio grid gap-4 py-6 lg:grid-cols-4">
        <aside className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-1">
          <div className="text-xs font-semibold text-slate-500">Navegación</div>
          <div className="mt-3 flex flex-col gap-2">
            <Link
              className="rounded-xl bg-slate-50 px-3 py-2 text-sm font-semibold hover:bg-slate-100"
              href="/app/padre"
            >
              Padre
            </Link>
            <Link
              className="rounded-xl bg-slate-50 px-3 py-2 text-sm font-semibold hover:bg-slate-100"
              href="/app/docente"
            >
              Docente
            </Link>
            <Link
              className="rounded-xl bg-slate-50 px-3 py-2 text-sm font-semibold hover:bg-slate-100"
              href="/app/admin"
            >
              Admin
            </Link>
          </div>

          <div className="mt-4 rounded-2xl bg-pio-blue/10 p-3 text-xs text-slate-700">
            ETAPA 1: solo UI. ETAPA 2: auth real y datos.
          </div>
        </aside>

        <main className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-3">
          {children}
        </main>
      </div>
    </div>
  );
}
