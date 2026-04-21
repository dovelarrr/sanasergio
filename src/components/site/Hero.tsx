import { useEffect, useState } from "react";
import { Phone, MessageCircle, ShieldCheck, Clock } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { telLink, waLink } from "@/lib/contact";

export default function Hero() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden text-white bg-dark">
      {/* Parallax bg */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${y * 0.25}px, 0) scale(1.1)` }}
      >
        <img
          src={hero}
          alt="Reforma de vivienda en Madrid"
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
      </div>
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/30 pointer-events-none" />

      <div className="container-px mx-auto max-w-7xl py-32 md:py-40 relative z-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-sm font-semibold animate-fade-in">
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            Madrid · Latina y alrededores
          </span>

          <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-balance animate-fade-in-up">
            ¿Necesitas una <span className="text-accent">reforma</span> en Madrid?
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl text-balance animate-fade-in-up" style={{ animationDelay: "150ms" }}>
            Reformas rápidas, limpias y profesionales en tu vivienda o local.
            Te damos <strong className="text-white">presupuesto el mismo día</strong>, sin sorpresas ni sobrecostes.
          </p>

          <div className="mt-9 flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="pulse-wa group inline-flex items-center gap-3 bg-gradient-whatsapp text-whatsapp-foreground font-bold px-7 py-4 rounded-full shadow-wa hover:scale-[1.04] active:scale-95 transition-transform"
            >
              <MessageCircle className="size-5" />
              WhatsApp ahora
            </a>
            <a
              href={telLink}
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur border border-white/30 text-white font-semibold px-7 py-4 rounded-full hover:bg-white/20 transition-colors"
            >
              <Phone className="size-5" />
              Llamar ahora
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80 animate-fade-in-up" style={{ animationDelay: "450ms" }}>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-accent" /> Sin sorpresas ni sobrecostes</span>
            <span className="inline-flex items-center gap-2"><Clock className="size-4 text-accent" /> Presupuesto en el mismo día</span>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/60 text-xs">
        <span>SCROLL</span>
        <span className="block w-px h-10 bg-white/40 overflow-hidden relative">
          <span className="absolute inset-0 bg-accent animate-[marquee_2s_ease-in-out_infinite]" style={{ animation: "floaty 2s ease-in-out infinite" }} />
        </span>
      </div>
    </section>
  );
}
