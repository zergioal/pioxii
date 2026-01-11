"use client";

import { useRouter } from "next/navigation";

export default function DemoLogoutButton({
  className = "",
  goTo = "/",
  label = "Salir",
}: {
  className?: string;
  goTo?: string;
  label?: string;
}) {
  const router = useRouter();

  function onLogout() {
    localStorage.removeItem("pio_demo_role");
    localStorage.removeItem("pio_demo_user");
    router.push(goTo);
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={onLogout}
      className={className}
      aria-label="Salir del modo demo"
    >
      {label}
    </button>
  );
}
