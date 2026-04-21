import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { PHONE_DISPLAY, telLink, waLink } from "@/lib/contact";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark/85 backdrop-blur-xl border-b border-white/10 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container-px mx-auto max-w-7xl flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 shrink-0">
          <img src={logo} alt="Reformas General Sergio Sanabria" className="h-14 sm:h-16 lg:h-20 w-auto drop-shadow-lg" />
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-white/90 font-medium">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={telLink}
            className="flex items-center gap-2 text-white font-semibold hover:text-accent transition-colors"
          >
            <Phone className="size-4" />
            <span className="hidden lg:inline">{PHONE_DISPLAY}</span>
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="bg-gradient-whatsapp text-whatsapp-foreground font-semibold px-5 py-2.5 rounded-full shadow-wa hover:scale-105 active:scale-95 transition-transform"
          >
            Presupuesto rápido
          </a>
        </div>

        <button
          aria-label="Menú"
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-dark/95 backdrop-blur-xl border-t border-white/10 animate-fade-in">
          <div className="container-px mx-auto py-6 flex flex-col gap-4 text-white">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-lg py-2 border-b border-white/10">
                {l.label}
              </a>
            ))}
            <a href={telLink} className="flex items-center gap-2 mt-2">
              <Phone className="size-5 text-accent" /> {PHONE_DISPLAY}
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="bg-gradient-whatsapp text-whatsapp-foreground text-center font-semibold px-5 py-3 rounded-full shadow-wa"
            >
              WhatsApp ahora
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
