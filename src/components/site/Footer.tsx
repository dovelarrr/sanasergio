import logo from "@/assets/logo.png";
import { ADDRESS, PHONE_DISPLAY, telLink } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      <div className="container-px mx-auto max-w-7xl py-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <div>
          <div className="bg-white inline-block rounded-2xl p-3 shadow-elegant">
            <img src={logo} alt="Reformas General Sergio Sanabria" className="h-20 w-auto" />
          </div>
          <p className="mt-4 text-sm max-w-xs">
            Reformas integrales en Madrid. Construcción y renovación de calidad.
          </p>
        </div>
        <div>
          <h3 className="font-display text-white text-lg">Contacto</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>{ADDRESS}</li>
            <li><a href={telLink} className="hover:text-accent transition-colors">{PHONE_DISPLAY}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-white text-lg">Servicios</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Reformas integrales</li>
            <li>Baños y cocinas</li>
            <li>Pintura y albañilería</li>
            <li>Reparaciones generales</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-px mx-auto max-w-7xl py-6 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>© 2026 Reformas General Sergio Sanabria · Todos los derechos reservados</span>
          <span>Hecho con cariño en Madrid</span>
        </div>
      </div>
    </footer>
  );
}
