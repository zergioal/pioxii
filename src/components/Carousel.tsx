"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Slide = {
  id: string;
  src: string;
  alt: string;
  href?: string; // si existe, slide clickeable
  cta?: string;
};

export default function Carousel() {
  const slides: Slide[] = useMemo(
    () => [
      {
        id: "s1",
        src: "/assets/banner1.gif",
        alt: "Banner 1 - Colegio PIO XII",
      },
      {
        id: "s2",
        src: "/assets/banner2.gif",
        alt: "Banner 2 - Pagar mensualidades",
        href: "/pago-mensualidad",
        cta: "Pagar mensualidad",
      },
      {
        id: "s3",
        src: "/assets/banner3.gif",
        alt: "Banner 3 - Comunidad educativa",
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [slides.length]);

  const current = slides[index];

  const SlideInner = (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
      <div className="relative aspect-[16/6] w-full">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          className="object-cover"
          priority
        />
      </div>

      {current.cta && (
        <div className="absolute bottom-3 left-3 rounded-xl bg-white/85 px-3 py-2 text-sm font-semibold text-slate-900 backdrop-blur">
          {current.cta} →
        </div>
      )}

      {/* Dots */}
      <div className="absolute bottom-3 right-3 flex gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setIndex(i)}
            aria-label={`Ir al slide ${i + 1}`}
            className={[
              "h-2.5 w-2.5 rounded-full border border-white/70",
              i === index ? "bg-pio-yellow" : "bg-white/50",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );

  if (current.href) {
    return (
      <Link href={current.href} aria-label="Ir a Pagar Mensualidad">
        {SlideInner}
      </Link>
    );
  }

  return SlideInner;
}
