import { MessageCircle, Phone } from "lucide-react";
import { telLink, waLink } from "@/lib/contact";

export default function UrgencyBand() {
  return (
    <section className="relative bg-gradient-accent text-accent-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-20 -left-20 size-80 rounded-full bg-white/30 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 size-80 rounded-full bg-white/20 blur-3xl" />
      </div>

      <div className="container-px mx-auto max-w-7xl py-12 md:py-14 relative flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="reveal">
          <p className="font-display text-2xl sm:text-3xl font-extrabold">
            🔥 Plazas limitadas este mes en Madrid
          </p>
          <p className="opacity-90 mt-1">Asegura tu reforma con presupuesto sin compromiso.</p>
        </div>

        <div className="reveal flex flex-wrap gap-3 justify-center">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 bg-white text-primary font-bold px-6 py-3 rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg"
          >
            <MessageCircle className="size-5 text-whatsapp" /> WhatsApp
          </a>
          <a
            href={telLink}
            className="inline-flex items-center gap-2 bg-dark text-white font-bold px-6 py-3 rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg"
          >
            <Phone className="size-5" /> Llamar
          </a>
        </div>
      </div>
    </section>
  );
}
