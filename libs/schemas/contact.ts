import { z } from "zod";

/** Shared by the client form (react-hook-form) and the server action. */
export const contactSchema = z.object({
  company: z
    .string()
    .trim()
    .min(1, "Company name is required")
    .max(100, "Company name is too long"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "Email is too long")
    .pipe(z.email("Invalid email address")),
  tel: z
    .string()
    .trim()
    // Digits plus common separators, with an optional leading "+".
    .regex(/^\+?[0-9()\-\s]+$/, "Invalid telephone number")
    // Store only the digits (and "+"), e.g. "099-000-0000" -> "0990000000".
    .transform((tel) => tel.replace(/[()\-\s]/g, ""))
    // 9 digits (Thai landline) up to 15 (longest international number, E.164).
    .pipe(z.string().regex(/^\+?\d{9,15}$/, "Invalid telephone number")),
});

/** What the form holds (raw input). */
export type ContactFormInput = z.input<typeof contactSchema>;
/** What validation returns (normalized: lowercase email, digits-only tel). */
export type ContactFormValues = z.output<typeof contactSchema>;

/** Hidden input that humans never fill. Bots that fill every field get dropped. */
export const HONEYPOT_FIELD = "website";

export type ContactFormState = {
  success: boolean;
  error?: string | null;
  fieldErrors?: Partial<Record<keyof ContactFormValues, string[]>>;
  timestamp?: number;
};
