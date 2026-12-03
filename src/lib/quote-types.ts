import type { Quote } from "./quote-schema";

export type QuoteField = keyof Quote;

/** State returned by the submitQuote Server Action. */
export type QuoteState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<QuoteField, string[]>>;
  /** Echoed back on error so the visitor does not lose what they typed. */
  values?: Partial<Record<QuoteField, string>>;
  /** Pre-filled WhatsApp link with the submitted details. */
  whatsappUrl?: string;
};

export const initialQuoteState: QuoteState = { status: "idle" };
