function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        fill="currentColor"
        d="M13.5 22v-8h2.7l.5-3h-3.2V9.1c0-.9.3-1.6 1.7-1.6H17V4.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.7-4.5 4.7V11H7v3h2.8v8h3.7Z"
      />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        fill="currentColor"
        d="M20.5 11.9c0 4.6-3.8 8.4-8.4 8.4-1.5 0-2.9-.4-4.1-1l-3 1 1-2.9c-.7-1.2-1.1-2.6-1.1-4.1 0-4.6 3.8-8.4 8.4-8.4 4.6 0 8.2 3.7 8.2 8.3Zm-8.2-6.3c-3.5 0-6.4 2.9-6.4 6.4 0 1.4.4 2.7 1.2 3.8l.2.3-.6 1.7 1.7-.6.3.2c1.1.7 2.3 1.1 3.6 1.1 3.5 0 6.4-2.9 6.4-6.4 0-3.5-2.8-6.5-6.4-6.5Zm3.7 8.8c-.2-.1-1.2-.6-1.4-.7-.2-.1-.4-.1-.6.1-.2.2-.6.7-.7.8-.1.1-.3.2-.5.1-.2-.1-1-.4-1.9-1.3-.7-.6-1.1-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5c.1-.1.1-.3.2-.4 0-.1 0-.3-.1-.4-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.7-.8 1.8 0 1 .8 2 1 2.2.1.2 1.6 2.5 3.9 3.5.6.2 1 .4 1.4.5.6.2 1.1.2 1.5.1.5-.1 1.2-.5 1.4-1 .2-.5.2-.9.1-1 0-.2-.2-.2-.4-.3Z"
      />
    </svg>
  );
}

function IconYouTube() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        fill="currentColor"
        d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2 31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8ZM10.2 15.2V8.8L15.8 12l-5.6 3.2Z"
      />
    </svg>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-white hover:bg-white/10"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="mt-14 bg-pio-blue text-white">
      <div className="container-pio py-10">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <div className="text-lg font-extrabold">Colegio PIO XII</div>
            <p className="text-sm text-white/80">
              Sitio institucional (UI/UX) — ETAPA 1.
            </p>
            <p className="text-sm text-white/80">
              Dirección: (mock) · Tel: (mock)
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-semibold">Enlaces</div>
            <ul className="space-y-1 text-sm text-white/80">
              <li>Comunicados</li>
              <li>Calendario 2026</li>
              <li>Plantel</li>
              <li>Pago mensualidad</li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Síguenos</div>
            <div className="flex items-center gap-2">
              <SocialLink href="#" label="Facebook">
                <IconFacebook />
              </SocialLink>
              <SocialLink href="#" label="WhatsApp">
                <IconWhatsApp />
              </SocialLink>
              <SocialLink href="#" label="YouTube">
                <IconYouTube />
              </SocialLink>
            </div>

            <p className="text-xs text-white/70">
              Tip: cambia los enlaces “#” por tus URLs reales (Facebook,
              WhatsApp, YouTube).
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-xs text-white/70">
          © {new Date().getFullYear()} Colegio PIO XII · Todos los derechos
          reservados
        </div>
      </div>
    </footer>
  );
}
