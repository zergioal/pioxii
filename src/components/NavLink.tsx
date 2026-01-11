"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "dark" | "light";
};

export default function NavLink({
  href,
  children,
  className = "",
  onClick,
  variant = "dark",
}: Props) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  const variantClass =
    variant === "light" ? "nav-link nav-link--light" : "nav-link";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${variantClass} text-sm font-semibold ${className}`}
      data-active={isActive ? "true" : "false"}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
