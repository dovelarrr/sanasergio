import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/contact";

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Contactar por WhatsApp"
      className="pulse-wa fixed bottom-5 right-5 z-50 size-14 sm:size-16 grid place-items-center rounded-full bg-gradient-whatsapp text-whatsapp-foreground shadow-wa hover:scale-110 active:scale-95 transition-transform"
    >
      <MessageCircle className="size-7 sm:size-8" />
    </a>
  );
}
