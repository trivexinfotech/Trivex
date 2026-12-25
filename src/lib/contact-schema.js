import { z } from "zod";
import { buildWhatsAppHref } from "@/data/site";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  businessType: z
    .string()
    .trim()
    .min(2, "Please choose your business type.")
    .max(80, "Business type is too long."),
  phoneOrWhatsapp: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number.")
    .max(30, "Phone or WhatsApp number is too long."),
  services: z
    .array(z.string().trim().max(60))
    .min(1, "Please select at least one service.")
    .max(5, "Select up to 5 services."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a short note (10+ characters).")
    .max(1200, "Message must be 1200 characters or fewer."),
  website: z.string().max(200).optional().default(""),
});

export function buildContactWhatsAppUrl(values) {
  const lines = [
    "Hi Trivex, I want to talk about a project.",
    `Name: ${values.name}`,
    `Business: ${values.businessType}`,
    `Phone/WhatsApp: ${values.phoneOrWhatsapp}`,
    `Services: ${values.services.join(", ")}`,
    `Details: ${values.message}`,
  ];
  return buildWhatsAppHref(lines.join("\n"));
}
