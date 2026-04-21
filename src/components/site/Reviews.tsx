import { useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  { name: "Arnaldo Rodas Rolon", time: "Hace 1 mes", text: "Buen trabajo amigo 👌👍" },
  { name: "Laura Martínez", time: "Hace 2 semanas", text: "Me hicieron la reforma del baño y quedó perfecto. Muy limpios y profesionales." },
  { name: "Carlos Gómez", time: "Hace 1 mes", text: "Serios, rápidos y muy buen acabado. Recomendables." },
  { name: "Marta Sánchez", time: "Hace 3 semanas", text: "Excelente trabajo en la cocina, cumplieron plazos y presupuesto." },
  { name: "Iván Rodríguez", time: "Hace 2 meses", text: "Muy buena comunicación y resultados impecables." },
  { name: "José Manuel Díaz", time: "Hace 1 mes", text: "Reforma completa de piso, todo perfecto y sin problemas." },
  { name: "Sofía Herrera", time: "Hace 3 semanas", text: "Muy profesionales, dejaron todo limpio y bien terminado." },
];

const initials = (n: string) =>
  n.split(" ").slice(0, 2).map((s) => s[0]).join("").toUpperCase();

export default function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);

  const next = () => setI((v) => (v + 1) % reviews.length);
  const prev = () => setI((v) => (v - 1 + reviews.length) % reviews.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="py-24 bg-background">
      <div className="container-px mx-auto max-w-5xl text-center">
        <p className="reveal text-accent font-semibold uppercase tracking-widest text-sm">Reseñas verificadas</p>
        <h2 className="reveal mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
          Lo que dicen nuestros <span className="text-accent">clientes</span>
        </h2>

        <div
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current == null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (dx > 50) prev();
            else if (dx < -50) next();
            touch.current = null;
          }}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${i * 100}%)` }}
            >
              {reviews.map((r) => (
                <div key={r.name} className="min-w-full px-2 sm:px-8">
                  <article className="bg-card mx-auto max-w-2xl rounded-3xl p-8 sm:p-12 shadow-elegant border border-border text-left">
                    <div className="flex items-center gap-4">
                      <div className="size-14 rounded-full bg-gradient-accent text-white grid place-items-center font-bold text-lg">
                        {initials(r.name)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary">{r.name}</h3>
                        <p className="text-xs text-muted-foreground">{r.time}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-0.5 text-accent">
                      {Array.from({ length: 5 }).map((_, k) => (
                        <Star key={k} className="size-5 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-lg text-foreground/90 leading-relaxed">"{r.text}"</p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prev}
            aria-label="Anterior"
            className="absolute -left-2 sm:left-0 top-1/2 -translate-y-1/2 size-11 rounded-full bg-card border border-border shadow-card grid place-items-center hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={next}
            aria-label="Siguiente"
            className="absolute -right-2 sm:right-0 top-1/2 -translate-y-1/2 size-11 rounded-full bg-card border border-border shadow-card grid place-items-center hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ChevronRight className="size-5" />
          </button>

          <div className="mt-8 flex justify-center gap-2">
            {reviews.map((_, k) => (
              <button
                key={k}
                aria-label={`Ir a reseña ${k + 1}`}
                onClick={() => setI(k)}
                className={`h-2 rounded-full transition-all ${i === k ? "w-8 bg-accent" : "w-2 bg-border"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
