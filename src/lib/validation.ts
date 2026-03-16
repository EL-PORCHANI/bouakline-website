import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(8, "Le numéro de téléphone est invalide")
  .regex(/^[0-9+\s()-]+$/, "Le numéro contient des caractères invalides");

export const whatsappReservationSchema = z.object({
  fullName: z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères"),
  phone: phoneSchema,
  email: z
    .string()
    .trim()
    .email("Email invalide")
    .optional()
    .or(z.literal("")),
  boutiqueId: z.string().trim().min(1, "Veuillez sélectionner une boutique"),
  preferredDate: z.string().optional().or(z.literal("")),
  message: z.string().optional().or(z.literal("")),
});

export const whatsappContactSchema = z.object({
  fullName: z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères"),
  phone: phoneSchema,
  email: z.string().trim().email("Email invalide"),
  subject: z.string().trim().min(3, "Le sujet doit contenir au moins 3 caractères"),
  message: z.string().trim().min(10, "Le message doit contenir au moins 10 caractères"),
});

export const whatsappItemReservationSchema = z.object({
  fullName: z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères"),
  phone: phoneSchema,
  email: z
    .string()
    .trim()
    .email("Email invalide")
    .optional()
    .or(z.literal("")),
  boutiqueId: z.string().optional().or(z.literal("")),
  message: z.string().optional().or(z.literal("")),
});

export type WhatsAppReservationData = z.infer<typeof whatsappReservationSchema>;
export type WhatsAppContactData = z.infer<typeof whatsappContactSchema>;
export type WhatsAppItemReservationData = z.infer<typeof whatsappItemReservationSchema>;
