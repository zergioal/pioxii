"use client";

import { useEffect, useRef, useState } from "react";
import NavLink from "@/components/NavLink";
import { NAV_ITEMS } from "@/data/nav";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MobileNav({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [openNosotros, setOpenNosotros] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (panelRef.current && !panelRef.current.contains(target)) onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px]">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 p-4">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-pio-blue text-white font-bold">
              P
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Colegio PIO XII</div>
              <div className="text-xs text-slate-500">Menú</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50"
            aria-label="Cerrar menú"
          >
            Cerrar
          </button>
        </div>

        <nav className="p-3">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              if (!item.children && item.href) {
                return (
                  <NavLink key={item.label} href={item.href} onClick={onClose}>
                    {item.label}
                  </NavLink>
                );
              }

              // Nosotros (collapsible)
              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="mt-1 rounded-2xl border border-slate-200 p-2"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenNosotros((v) => !v)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                      aria-expanded={openNosotros}
                    >
                      <span>{item.label}</span>
                      <span className="text-slate-500">
                        {openNosotros ? "—" : "+"}
                      </span>
                    </button>

                    {openNosotros && (
                      <div className="mt-1 flex flex-col gap-1 pl-2">
                        {item.children.map((c) => (
                          <NavLink
                            key={c.href}
                            href={c.href}
                            onClick={onClose}
                            className="text-sm font-medium"
                          >
                            {c.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return null;
            })}
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-xs text-slate-600">
            Tip: Puedes cerrar el menú con{" "}
            <span className="font-semibold">Esc</span>.
          </div>
        </nav>
      </div>
    </div>
  );
}
