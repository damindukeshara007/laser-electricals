import { z } from "zod";
import { services, type ServiceId } from "@/data/company";

/** Form field names. `company_website` is the honeypot and is never validated as data. */
export const HONEYPOT_FIELD = "company_website";

export const SERVICE_VALUES = [
  "telecom-broadcast",
  "electrical-wiring",
  "lightning-earthing",
  "cctv-security",
  "plumbing-sanitation",
  "maintenance",
  "not-sure",
] as const satisfies readonly (ServiceId | "not-sure")[];

export type ServiceValue = (typeof SERVICE_VALUES)[number];

export const serviceOptions: readonly { value: ServiceValue; label: string }[] = [
  ...services.map((s) => ({ value: s.id, label: s.name })),
  { value: "not-sure", label: "Not sure yet" },
];

export const serviceLabel = (value: string) =>
  serviceOptions.find((o) => o.value === value)?.label ?? "Not sure yet";

/** Rejects control characters (keeps tab and newlines) so stored text stays clean. */
function hasNoControlChars(value: string): boolean {
  for (const ch of value) {
    const code = ch.codePointAt(0) ?? 0;
    if ((code < 32 && code !== 9 && code !== 10 && code !== 13) || code === 127) {
      return false;
    }
  }
  return true;
}

const clean = "Remove unsupported characters";

export const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name")
    .max(80, "Keep the name under 80 characters")
    .refine(hasNoControlChars, clean),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => /^\+?[\d\s\-()]{7,20}$/.test(v) && v.replace(/\D/g, "").length >= 7 && v.replace(/\D/g, "").length <= 15,
      "Enter a valid phone number, for example +94 77 123 4567",
    ),
  email: z
    .string()
    .trim()
    .max(254, "Email is too long")
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email address"),
  service: z.enum(SERVICE_VALUES, "Choose a service"),
  location: z
    .string()
    .trim()
    .max(120, "Keep the location under 120 characters")
    .refine(hasNoControlChars, clean),
  message: z
    .string()
    .trim()
    .min(10, "Describe the work in at least 10 characters")
    .max(2000, "Keep the description under 2000 characters")
    .refine(hasNoControlChars, clean),
});

export type Quote = z.infer<typeof quoteSchema>;
