"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { company, whatsappHref } from "@/data/company";
import { deliverQuote } from "@/lib/quote-delivery";
import { HONEYPOT_FIELD, quoteSchema, serviceLabel } from "@/lib/quote-schema";
import type { QuoteField, QuoteState } from "@/lib/quote-types";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { buildWhatsAppMessage } from "@/lib/whatsapp";

const FIELDS: readonly QuoteField[] = ["name", "phone", "email", "service", "location", "message"];
const WINDOW_MS = 15 * 60 * 1000;

const SUCCESS = "Your request has been sent. We will contact you on the number you gave.";

/**
 * Quote request Server Action.
 * Order: honeypot, per-client rate limits, zod validation, delivery.
 * Origin/CSRF checks are enforced by Next.js for every Server Action.
 */
export async function submitQuote(
  _prev: QuoteState,
  formData: FormData,
): Promise<QuoteState> {
  // 1. Honeypot: bots fill the hidden field. Answer with a fake success so the
  //    bot learns nothing, and deliver nothing.
  const trap = formData.get(HONEYPOT_FIELD);
  if (typeof trap === "string" && trap.trim() !== "") {
    return { status: "success", message: SUCCESS };
  }

  const raw = Object.fromEntries(
    FIELDS.map((f) => [f, typeof formData.get(f) === "string" ? (formData.get(f) as string) : ""]),
  ) as Record<QuoteField, string>;

  const primary = company.contact.phones[0];
  const whatsappUrl = whatsappHref(
    primary,
    buildWhatsAppMessage({
      name: raw.name,
      service: raw.service ? serviceLabel(raw.service) : undefined,
      location: raw.location,
      details: raw.message,
    }),
  );

  // 2. Rate limiting, keyed by client address (see src/lib/rate-limit.ts).
  const key = clientKey(await headers());
  const attempts = rateLimit(`quote-attempt:${key}`, { limit: 30, windowMs: WINDOW_MS });
  if (!attempts.ok) {
    return {
      status: "error",
      message: "Too many attempts from this connection. Please wait a few minutes, or send the details on WhatsApp.",
      values: raw,
      whatsappUrl,
    };
  }

  // 3. Validation (server-side, whatever the browser did).
  const parsed = quoteSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Check the highlighted fields and send again.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values: raw,
    };
  }

  // 4. Stricter limit on valid submissions that would trigger an email.
  const sends = rateLimit(`quote-send:${key}`, { limit: 5, windowMs: WINDOW_MS });
  if (!sends.ok) {
    return {
      status: "error",
      message: "You have sent several requests recently. Please wait a few minutes, or use WhatsApp or phone.",
      values: raw,
      whatsappUrl,
    };
  }

  // 5. Delivery. Never claim success for a request that was not delivered.
  const result = await deliverQuote(parsed.data);
  if (!result.ok) {
    return {
      status: "error",
      message:
        result.reason === "not-configured"
          ? "Online quote requests are not switched on yet. Send the same details on WhatsApp or call us."
          : "We could not send your request. Please try again, or send it on WhatsApp or call us.",
      values: raw,
      whatsappUrl,
    };
  }

  return {
    status: "success",
    message:
      result.mode === "dev-log"
        ? "Development mode: the request was validated and logged to the server console, not emailed."
        : SUCCESS,
    whatsappUrl,
  };
}
