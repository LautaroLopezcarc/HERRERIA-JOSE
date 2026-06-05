import React from "react";
import { Flame, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle lines grid deco */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1f293703_1px,transparent_1px),linear-gradient(to_bottom,#1f293703_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo & Intro */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-zinc-900 border border-zinc-800 p-2 rounded-lg text-blue-500 flex items-center justify-center">
                <Flame size={18} className="fill-blue-500/10" />
              </div>
              <span className="font-display font-extrabold text-lg tracking-wider text-zinc-100">
                FORJA <span className="text-blue-500">&</span> CO.
              </span>
            </div>
            <p className="font-sans text-zinc-500 text-sm max-w-sm leading-relaxed font-light">
              Taller de diseño y forja contemporánea. Nos especializamos en la resolución de detalles constructivos complejos en hierro y acero, combinando durabilidad estructural con estética moderna.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-blue-500 hover:border-blue-500/30 transition-all duration-300 shadow-sm"
                aria-label="Instagram"
              >
                <svg
                  className="w-[18px] h-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-blue-500 hover:border-blue-500/30 transition-all duration-300 shadow-sm"
                aria-label="Facebook"
              >
                <svg
                  className="w-[18px] h-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="mailto:contacto@forjayco.com"
                className="w-10 h-10 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-blue-500 hover:border-blue-500/30 transition-all duration-300 shadow-sm"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-zinc-200 text-sm uppercase tracking-wider mb-6">
              Navegación
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Inicio", id: "inicio" },
                { label: "Servicios", id: "servicios" },
                { label: "Mis Trabajos", id: "trabajos" },
                { label: "Contacto", id: "contacto" },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className="font-sans text-zinc-400 hover:text-blue-500 transition-colors text-sm font-light cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location Info */}
          <div>
            <h4 className="font-display font-bold text-zinc-200 text-sm uppercase tracking-wider mb-6">
              Dirección & Taller
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-blue-500 shrink-0 mt-0.5" />
                <p className="font-sans text-zinc-400 text-sm font-light leading-relaxed">
                  Parque Industrial Sur, Galpón 4<br />
                  Buenos Aires, Argentina
                </p>
              </div>
              <div className="pt-2">
                <p className="font-sans text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                  Horarios de Atención
                </p>
                <p className="font-sans text-zinc-400 text-sm font-light mt-1">
                  Lunes a Viernes: 8:00 - 17:00 hs<br />
                  Sábados: 9:00 - 13:00 hs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-zinc-600 text-xs font-light text-center sm:text-left">
            © {currentYear} FORJA & CO. Todos los derechos reservados.
          </p>
          <p className="font-sans text-zinc-600 text-xs font-light text-center sm:text-right">
            Diseño e Ingeniería por <span className="text-zinc-500">Antigravity Studio</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
