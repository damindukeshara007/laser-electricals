import { company } from "@/data/company";
import { serviceLabel, type Quote } from "./quote-schema";

/**
 * Delivers a validated quote request by email through Resend's HTTP API.
 * This is the only vendor-specific file: replace the fetch to use another
 * provider without touching the form or the action.
 *
 * Environment:
 *   RESEND_API_KEY     API key
 *   QUOTE_FROM_EMAIL   verified sender, e.g. "LASER Website <quotes@yourdomain.lk>"
 *   QUOTE_TO_EMAIL     recipient (defaults to company.contact.email)
 *
 * If it is not configured, production returns `not-configured` and the form
 * says so and offers WhatsApp. It never reports success for an unsent request.
 */

export type DeliveryResult =
  | { ok: true; mode: "sent" | "dev-log" }
  | { ok: false; reason: "not-configured" | "failed" };

function bodyText(q: Quote): string {
  return [
    `New quote request from the website`,
    ``,
    `Name: ${q.name}`,
    `Phone: ${q.phone}`,
    `Email: ${q.email || "(not given)"}`,
    `Service: ${serviceLabel(q.service)}`,
    `Site location: ${q.location || "(not given)"}`,
    ``,
    `Details:`,
    q.message,
  ].join("\n");
}

export async function deliverQuote(q: Quote): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL ?? company.contact.email;

  if (!apiKey || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[quote:dev] not emailed (no RESEND_API_KEY / QUOTE_FROM_EMAIL)\n" + bodyText(q));
      return { ok: true, mode: "dev-log" };
    }
    return { ok: false, reason: "not-configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        // Subject comes from a fixed list, never from visitor input.
        subject: `Quote request: ${serviceLabel(q.service)}`,
        text: bodyText(q),
        ...(q.email ? { reply_to: q.email } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`[quote] delivery failed with status ${res.status}`);
      return { ok: false, reason: "failed" };
    }
    return { ok: true, mode: "sent" };
  } catch (err) {
    console.error("[quote] delivery error", err instanceof Error ? err.name : "unknown");
    return { ok: false, reason: "failed" };
  }
}
