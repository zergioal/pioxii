"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DemoLogoutButton from "@/components/DemoLogoutButton";

type Role = "padre" | "docente" | "admin";

const ROLE_META: Record<Role, { label: string; desc: string }> = {
  padre: {
    label: "Padre/Madre",
    desc: "Ver calificaciones, comunicados y calendario (demo).",
  },
  docente: {
    label: "Docente",
    desc: "Gestionar comunicados y ver avances (demo).",
  },
  admin: {
    label: "Admin",
    desc: "Panel institucional y administración (demo).",
  },
};

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("padre");
  const [user, setUser] = useState("demo@pioxii.bo");
  const [hasDemoSession, setHasDemoSession] = useState(false);

  useEffect(() => {
    const r = localStorage.getItem("pio_demo_role") as Role | null;
    if (r === "padre" || r === "docente" || r === "admin") {
      setRole(r);
      setHasDemoSession(true);
    }
  }, []);

  function onLogin(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem("pio_demo_role", role);
    localStorage.setItem("pio_demo_user", user);
    router.push(`/app/${role}`);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold hover:bg-slate-50"
        >
          ← Volver al inicio
        </Link>

        {hasDemoSession && (
          <DemoLogoutButton
            goTo="/"
            label="Salir (demo)"
            className="rounded-xl bg-pio-blue px-3 py-2 text-sm font-semibold text-white hover:opacity-95"
          />
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="inline-flex items-center rounded-full bg-pio-yellow/40 px-3 py-1 text-xs font-semibold text-slate-900">
            Acceso demo · ETAPA 1
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            Ingreso al sistema
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Esto es solo UI/UX. No hay autenticación real todavía. En ETAPA 2
            conectaremos Supabase.
          </p>

          <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-semibold">Rol seleccionado:</p>
            <p className="mt-1">
              <span className="font-semibold text-pio-blue">
                {ROLE_META[role].label}
              </span>{" "}
              — {ROLE_META[role].desc}
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Selecciona tu rol</h2>

          <form onSubmit={onLogin} className="mt-4 space-y-4">
            <label className="space-y-1 block">
              <span className="text-sm font-semibold text-slate-700">
                Usuario (demo)
              </span>
              <input
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm outline-none focus:border-pio-blue"
                placeholder="correo@ejemplo.com"
              />
            </label>

            <div className="grid gap-3">
              {(["padre", "docente", "admin"] as Role[]).map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setRole(r)}
                  className={[
                    "text-left rounded-2xl border p-4 transition",
                    role === r
                      ? "border-pio-blue bg-pio-blue/10"
                      : "border-slate-200 bg-white hover:bg-slate-50",
                  ].join(" ")}
                  aria-pressed={role === r}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {ROLE_META[r].label}
                      </div>
                      <div className="mt-1 text-sm text-slate-600">
                        {ROLE_META[r].desc}
                      </div>
                    </div>
                    <span
                      className={[
                        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
                        role === r
                          ? "bg-pio-yellow/50 text-slate-900"
                          : "bg-slate-100 text-slate-600",
                      ].join(" ")}
                    >
                      {role === r ? "Seleccionado" : "Elegir"}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-pio-blue px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
            >
              Entrar (demo)
            </button>

            <p className="text-xs text-slate-500">
              Tip: el rol se guarda en tu navegador (localStorage) solo para
              esta demo.
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
