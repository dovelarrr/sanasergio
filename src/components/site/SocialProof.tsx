const items = [
  { icon: "🏠", title: "Reformas completas", desc: "Viviendas y locales llave en mano" },
  { icon: "⚡", title: "Rapidez en obra", desc: "Cumplimos plazos sin retrasos" },
  { icon: "🧰", title: "Profesionales expertos", desc: "Equipo propio cualificado" },
  { icon: "⭐", title: "Clientes satisfechos", desc: "Acabados con garantía" },
];

export default function SocialProof() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <div
              key={it.title}
              className="reveal group bg-card rounded-2xl p-6 text-center shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="text-5xl mb-3 transition-transform duration-500 group-hover:scale-110">{it.icon}</div>
              <h3 className="font-display text-lg text-primary">{it.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
