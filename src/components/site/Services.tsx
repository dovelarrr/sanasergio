import { Home, Bath, ChefHat, PaintBucket, Wrench, Hammer, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/contact";

const services = [
  { icon: Home, title: "Reformas integrales", desc: "Viviendas y locales llave en mano, gestionamos todo el proyecto." },
  { icon: Bath, title: "Baños", desc: "Diseño moderno, fontanería, alicatado y acabados premium." },
  { icon: ChefHat, title: "Cocinas", desc: "Cocinas funcionales, electrodomésticos y mobiliario a medida." },
  { icon: PaintBucket, title: "Pintura", desc: "Pintura interior y exterior con acabados perfectos y limpios." },
  { icon: Hammer, title: "Albañilería", desc: "Tabiques, suelos, alicatados y trabajos estructurales." },
  { icon: Wrench, title: "Reparaciones generales", desc: "Pequeños arreglos, fontanería, electricidad y mantenimiento." },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-secondary">
      <div className="container-px mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto">
          <p className="reveal text-accent font-semibold uppercase tracking-widest text-sm">Nuestros servicios</p>
          <h2 className="reveal mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            Todo lo que tu reforma <span className="text-accent">necesita</span>
          </h2>
          <p className="reveal mt-4 text-muted-foreground">
            Equipo propio especializado en cada fase del proyecto.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className="reveal group relative bg-card rounded-2xl p-7 shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 border border-border overflow-hidden"
                style={{ transitionDelay: `${(i % 3) * 100}ms` }}
              >
                <div className="absolute -top-12 -right-12 size-40 rounded-full bg-accent/5 group-hover:bg-accent/10 transition-colors" />
                <div className="relative">
                  <div className="size-14 rounded-xl bg-gradient-accent text-white grid place-items-center shadow-glow">
                    <Icon className="size-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-primary">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground">{s.desc}</p>
                  <a
                    href={waLink(`Hola Sergio, me interesa el servicio de ${s.title.toLowerCase()}.`)}
                    target="_blank"
                    rel="noopener"
                    className="mt-5 inline-flex items-center gap-2 text-whatsapp font-semibold group/link"
                  >
                    <MessageCircle className="size-4" />
                    <span className="border-b border-transparent group-hover/link:border-whatsapp transition-colors">
                      Solicitar presupuesto
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
