import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/contact";

export default function FinalCTA() {
  return (
    <section className="relative py-24 bg-gradient-dark text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 size-96 rounded-full bg-accent/30 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 size-96 rounded-full bg-whatsapp/20 blur-[120px]" />
      </div>

      <div className="container-px mx-auto max-w-4xl text-center relative">
        <h2 className="reveal font-display text-4xl sm:text-6xl text-balance leading-tight">
          Habla ahora con <span className="text-accent">Sergio Sanabria</span> y empieza tu reforma
        </h2>
        <p className="reveal mt-5 text-white/75 text-lg">
          Respuesta inmediata. Presupuesto sin compromiso. Resultados garantizados.
        </p>
        <div className="reveal mt-10 flex justify-center">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="pulse-wa inline-flex items-center gap-3 bg-gradient-whatsapp text-whatsapp-foreground font-bold text-lg px-9 py-5 rounded-full shadow-wa hover:scale-105 active:scale-95 transition-transform"
          >
            <MessageCircle className="size-6" /> WhatsApp ahora
          </a>
        </div>
      </div>
    </section>
  );
}
