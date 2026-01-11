"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AppEntryPage() {
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("pio_demo_role");
    if (role === "padre" || role === "docente" || role === "admin") {
      router.replace(`/app/${role}`);
    } else {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div className="p-6 text-sm text-slate-700">Cargando panel (demo)...</div>
  );
}
