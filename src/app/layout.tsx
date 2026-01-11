import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Colegio PIO XII",
  description: "Sitio web institucional - UI/UX (Etapa 1)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} min-h-dvh bg-white text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
