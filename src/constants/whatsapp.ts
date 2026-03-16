import { type BoutiqueId } from "@/data/boutiques";

export type WhatsAppTemplateKind = "reservation" | "collection" | "contact";

const DEFAULT_WHATSAPP_PHONE = "21620530190";

const BOUTIQUE_WHATSAPP_NUMBERS: Record<BoutiqueId, string> = {
  "centre-urbain-nord": DEFAULT_WHATSAPP_PHONE,
  "rue-lac-victoria": DEFAULT_WHATSAPP_PHONE,
};

export const WHATSAPP_CONFIG = {
  defaultPhone: DEFAULT_WHATSAPP_PHONE,
  boutiquePhones: BOUTIQUE_WHATSAPP_NUMBERS,
  templates: {
    reservation: {
      title: "Réservation de rendez-vous",
    },
    collection: {
      title: "Réservation de pièce",
    },
    contact: {
      title: "Message de contact",
    },
  } satisfies Record<WhatsAppTemplateKind, { title: string }>,
};

export const getWhatsAppPhoneForBoutique = (boutiqueId?: BoutiqueId | ""): string => {
  if (!boutiqueId) {
    return WHATSAPP_CONFIG.defaultPhone;
  }
  return WHATSAPP_CONFIG.boutiquePhones[boutiqueId] ?? WHATSAPP_CONFIG.defaultPhone;
};

export const buildWhatsAppLink = (phoneNumber: string, message: string): string => {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
};

export const openWhatsApp = (phoneNumber: string, message: string): void => {
  const link = buildWhatsAppLink(phoneNumber, message);
  window.open(link, "_blank", "noopener,noreferrer");
};
