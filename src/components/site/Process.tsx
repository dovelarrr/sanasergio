import { MessageCircle, FileText, Hammer } from "lucide-react";

const steps = [
  { icon: MessageCircle, n: "01", title: "Contactas por WhatsApp", desc: "Cuéntanos qué necesitas. Respondemos en minutos." },
  { icon: FileText, n: "02", title: "Presupuesto rápido", desc: "Visitamos y te damos precio cerrado el mismo día." },
  { icon: Hammer, n: "03", title: "Ejecutamos la reforma", desc: "Trabajo limpio, en plazo y con acabados profesionales." },
];

export default function Process() {
  return (
    <section id="proceso" className="py-24 bg-background">
      <div className="container-px mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto">
          <p className="reveal text-accent font-semibold uppercase tracking-widest text-sm">Cómo trabajamos</p>
          <h2 className="reveal mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            Tu reforma en <span className="text-accent">3 pasos</span>
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 relative">
          {/* connector line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px border-t-2 border-dashed border-border" />

          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.n}
                className="reveal relative text-center"
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                <div className="relative mx-auto size-24 rounded-full bg-card shadow-elegant border border-border grid place-items-center">
                  <Icon className="size-10 text-primary" />
                  <span className="absolute -top-2 -right-2 size-9 rounded-full bg-gradient-accent text-white grid place-items-center font-bold text-sm shadow-glow">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-primary">{s.title}</h3>
                <p className="mt-2 text-muted-foreground max-w-xs mx-auto">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
