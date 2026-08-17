import { site } from "../data/content";

export function whatsappLink(customMessage) {
  const message = encodeURIComponent(customMessage || site.whatsappMensagem);
  return `https://wa.me/${site.whatsappNumero}?text=${message}`;
}
