import bano from "@/assets/work-bano.jpg";
import cocina from "@/assets/work-cocina.jpg";
import salon from "@/assets/work-salon.jpg";
import pintura from "@/assets/work-pintura.jpg";
import bano2 from "@/assets/work-bano2.jpg";
import albanileria from "@/assets/work-albanileria.jpg";

const works = [
  { img: bano, title: "Reforma de baño completo", tag: "Baños" },
  { img: cocina, title: "Cocina moderna llave en mano", tag: "Cocinas" },
  { img: salon, title: "Salón reformado integral", tag: "Reforma integral" },
  { img: pintura, title: "Pintura interior profesional", tag: "Pintura" },
  { img: bano2, title: "Baño moderno con plato de ducha", tag: "Baños" },
  { img: albanileria, title: "Albañilería y obra interior", tag: "Albañilería" },
];

export default function Works() {
  return (
    <section id="trabajos" className="py-24 bg-secondary">
      <div className="container-px mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto">
          <p className="reveal text-accent font-semibold uppercase tracking-widest text-sm">Portfolio</p>
          <h2 className="reveal mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            Nuestros <span className="text-accent">trabajos</span>
          </h2>
          <p className="reveal mt-4 text-muted-foreground">
            Resultados reales que hablan por sí solos.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {works.map((w, i) => (
            <article
              key={w.title}
              className="reveal group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card hover:shadow-elegant cursor-pointer"
              style={{ transitionDelay: `${(i % 3) * 100}ms` }}
            >
              <img
                src={w.img}
                alt={w.title}
                loading="lazy"
                width={1024}
                height={768}
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="self-start text-xs uppercase tracking-widest bg-accent text-white px-2.5 py-1 rounded-full font-semibold">
                  {w.tag}
                </span>
                <h3 className="mt-3 font-display text-xl">{w.title}</h3>
                <p className="text-sm text-white/0 group-hover:text-white/85 transition-colors duration-500 mt-1">
                  Trabajo profesional realizado por nuestro equipo.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
