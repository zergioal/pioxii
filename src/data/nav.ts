export type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Inicio", href: "/" },
  {
    label: "Nosotros",
    children: [
      { label: "Historia", href: "/nosotros/historia" },
      { label: "Misión y Visión", href: "/nosotros/mision-vision" },
      { label: "Nuestro Colegio", href: "/nosotros/nuestro-colegio" },
    ],
  },
  { label: "Comunicados", href: "/comunicados" },
  { label: "Calendario 2026", href: "/calendario-2026" },
  { label: "Plantel", href: "/plantel" },
  { label: "Pago Mensualidad", href: "/pago-mensualidad" },
  { label: "Login", href: "/login" },
];
