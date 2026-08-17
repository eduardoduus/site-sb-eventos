import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../lib/whatsapp";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a SB Eventos no WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-0 bg-petroleo text-paper shadow-[0_6px_24px_rgba(35,31,32,0.25)] rounded-full overflow-hidden transition-all duration-300 hover:pr-5"
    >
      <span className="flex items-center justify-center w-14 h-14 shrink-0">
        <MessageCircle size={22} strokeWidth={1.5} />
      </span>
      <span className="max-w-0 group-hover:max-w-[160px] overflow-hidden whitespace-nowrap transition-all duration-300 text-sm font-light">
        Fale conosco
      </span>
    </a>
  );
}
