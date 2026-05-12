import { BRAND, DEFAULT_WHATSAPP_MESSAGE } from "./constants";

export function createWhatsAppLink(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
