"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import NavLink from "@/components/NavLink";
import MobileNav from "@/components/MobileNav";
import DemoLogoutButton from "@/components/DemoLogoutButton";

type Role = "padre" | "docente" | "admin" | null;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [nosotrosOpen, setNosotrosOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const [role, setRole] = useState<Role>(null);
  const [logoOk, setLogoOk] = useState(true);

  useEffect(() => {
    const r = localStorage.getItem("pio_demo_role");
    if (r === "padre" || r === "docente" || r === "admin") setRole(r);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNosotrosOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setNosotrosOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 nav-shell">
        <div className="container-pio flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 border border-white/15 overflow-hidden">
              {logoOk ? (
                <img
                  src="/assets/logo-pio-xii.png"
                  alt="Logo Colegio PIO XII"
                  className="h-full w-full object-contain p-1"
                  onError={() => setLogoOk(false)}
                />
              ) : (
                <div className="grid h-full w-full place-items-center bg-pio-yellow text-pio-blue font-extrabold">
                  P
                </div>
              )}
            </div>

            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">
                Colegio PIO XII
              </div>
              <div className="text-xs text-white/75">Institucional · UI/UX</div>
            </div>
          </Link>

          {/* Desktop */}
          <nav className="hidden md:flex items-center gap-1 text-white/90">
            <NavLink href="/" className="text-white" variant="dark">
              Inicio
            </NavLink>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                className="nav-link text-sm font-semibold text-white"
                aria-haspopup="menu"
                aria-expanded={nosotrosOpen}
                onClick={() => setNosotrosOpen((v) => !v)}
              >
                Nosotros <span className="text-white/80">▾</span>
              </button>

              {nosotrosOpen && (
                <div
                  role="menu"
                  aria-label="Menú Nosotros"
                  className="absolute left-0 mt-2 w-64 rounded-2xl border border-white/10 bg-white p-2 shadow-xl"
                >
                  <NavLink
                    href="/nosotros/historia"
                    variant="light"
                    className="w-full"
                  >
                    Historia
                  </NavLink>
                  <NavLink
                    href="/nosotros/mision-vision"
                    variant="light"
                    className="w-full"
                  >
                    Misión y Visión
                  </NavLink>
                  <NavLink
                    href="/nosotros/nuestro-colegio"
                    variant="light"
                    className="w-full"
                  >
                    Nuestro Colegio
                  </NavLink>
                </div>
              )}
            </div>

            <NavLink href="/comunicados" className="text-white" variant="dark">
              Comunicados
            </NavLink>
            <NavLink
              href="/calendario-2026"
              className="text-white"
              variant="dark"
            >
              Calendario 2026
            </NavLink>
            <NavLink href="/plantel" className="text-white" variant="dark">
              Plantel
            </NavLink>
            <NavLink
              href="/pago-mensualidad"
              className="text-white"
              variant="dark"
            >
              Pago
            </NavLink>

            {/* Acciones Demo */}
            {role ? (
              <>
                <Link
                  href={`/app/${role}`}
                  className="ml-2 inline-flex items-center justify-center rounded-xl bg-pio-yellow px-3 py-2 text-sm font-extrabold text-pio-blue shadow-sm hover:brightness-95"
                >
                  Panel
                </Link>
                <DemoLogoutButton
                  goTo="/"
                  label="Salir"
                  className="nav-link text-sm font-semibold text-white border border-white/15 hover:bg-white/10"
                />
              </>
            ) : (
              <Link
                href="/login"
                className="ml-2 inline-flex items-center justify-center rounded-xl bg-pio-yellow px-3 py-2 text-sm font-extrabold text-pio-blue shadow-sm hover:brightness-95"
              >
                Acceder
              </Link>
            )}
          </nav>

          {/* Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="md:hidden rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold text-white border border-white/15 hover:bg-white/15"
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
          >
            ☰ Menú
          </button>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
