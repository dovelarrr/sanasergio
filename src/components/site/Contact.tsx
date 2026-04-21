import { useState } from "react";
import { z } from "zod";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { ADDRESS, PHONE_DISPLAY, telLink, waLink } from "@/lib/contact";

const schema = z.object({
  name: z.string().trim().min(2, "Nombre demasiado corto").max(80),
  phone: z.string().trim().min(6, "Teléfono no válido").max(20),
  message: z.string().trim().min(5, "Cuéntanos un poco más").max(800),
});

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      phone: fd.get("phone"),
      message: fd.get("message"),
    });
    if (!parsed.success) {
      toast({
        title: "Revisa el formulario",
        description: parsed.error.issues[0].message,
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    const msg = `Hola Sergio, soy ${parsed.data.name} (tel: ${parsed.data.phone}). ${parsed.data.message}`;
    window.open(waLink(msg), "_blank", "noopener");
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Te redirigimos a WhatsApp", description: "Sergio te responderá enseguida." });
      e.currentTarget?.reset?.();
    }, 600);
  };

  return (
    <section id="contacto" className="py-24 bg-background">
      <div className="container-px mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto">
          <p className="reveal text-accent font-semibold uppercase tracking-widest text-sm">Contacto</p>
          <h2 className="reveal mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            Pide tu <span className="text-accent">presupuesto gratis</span>
          </h2>
          <p className="reveal mt-4 text-muted-foreground">
            Trabajamos en Madrid y alrededores. Respuesta el mismo día.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Form */}
          <div className="reveal reveal-left bg-card border border-border rounded-3xl p-8 sm:p-10 shadow-elegant">
            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="text-sm font-semibold text-primary">Nombre</label>
                <input
                  id="name" name="name" type="text" required maxLength={80}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-semibold text-primary">Teléfono</label>
                <input
                  id="phone" name="phone" type="tel" required maxLength={20}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
                  placeholder="+34 ..."
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-semibold text-primary">Mensaje</label>
                <textarea
                  id="message" name="message" rows={4} required maxLength={800}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition resize-none"
                  placeholder="Cuéntanos qué reforma necesitas..."
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-accent text-accent-foreground font-bold px-6 py-4 rounded-xl shadow-glow hover:scale-[1.02] active:scale-95 transition-transform disabled:opacity-60"
              >
                {loading ? "Enviando..." : "Solicitar presupuesto"}
              </button>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-whatsapp text-whatsapp-foreground font-semibold px-4 py-3 rounded-xl shadow-wa hover:scale-[1.02] transition-transform"
                >
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
                <a
                  href={telLink}
                  className="inline-flex items-center justify-center gap-2 bg-dark text-white font-semibold px-4 py-3 rounded-xl hover:scale-[1.02] transition-transform"
                >
                  <Phone className="size-4" /> Llamar
                </a>
              </div>
            </form>
          </div>

          {/* Map */}
          <div className="reveal reveal-right rounded-3xl overflow-hidden shadow-elegant border border-border bg-card flex flex-col">
            <div className="relative flex-1 min-h-[320px]">
              <iframe
                title="Ubicación Reformas General Sergio Sanabria"
                src="https://www.google.com/maps?q=Calle+Alejandrina+Moran+15+Madrid&output=embed"
                className="absolute inset-0 size-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-6 sm:p-8 bg-gradient-dark text-white">
              <h3 className="font-display text-xl">Trabajamos en Madrid y alrededores</h3>
              <div className="mt-4 space-y-2 text-white/85">
                <p className="flex items-start gap-2"><MapPin className="size-5 text-accent shrink-0 mt-0.5" /> {ADDRESS}</p>
                <p className="flex items-center gap-2"><Phone className="size-5 text-accent" /> {PHONE_DISPLAY}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
