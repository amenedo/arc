import { z } from "zod";
import { company } from "../data/company.ts";

const email = z
  .string()
  .trim()
  .min(1)
  .max(254)
  .toLowerCase()
  .pipe(z.email("Escribe un correo electrónico válido."));
const honeypot = z.string().max(512).optional();
export const waitlistSchema = z.object({ email, arc_hp: honeypot });
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribe un nombre de al menos dos caracteres.").max(100),
  email,
  type: z.enum(company.contactTypes, { error: "Elige un tipo de consulta." }),
  message: z.string().trim().min(10, "Escribe un mensaje de al menos diez caracteres.").max(3000),
  arc_hp: honeypot,
});
