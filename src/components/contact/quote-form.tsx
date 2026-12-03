"use client";

import { useActionState } from "react";
import { submitQuote } from "@/app/contact/actions";
import { btnOutline, btnPrimary } from "@/components/ui";
import { HONEYPOT_FIELD, serviceOptions } from "@/lib/quote-schema";
import { initialQuoteState, type QuoteField } from "@/lib/quote-types";

const inputClass =
  "mt-1.5 w-full rounded-[4px] border border-sky-300/25 bg-[#061224] px-3 py-3 text-base text-white placeholder:text-slate-400 focus:border-[#38bdf8] focus:outline-none aria-[invalid=true]:border-2 aria-[invalid=true]:border-[#38bdf8]";

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-slate-200">
        {label}
        {optional && <span className="font-normal text-slate-400"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-sky-300">
          <span aria-hidden="true" className="mr-1.5 inline-block h-2 w-2 bg-[#38bdf8]" />
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm() {
  const [state, formAction, pending] = useActionState(submitQuote, initialQuoteState);
  const err = (f: QuoteField) => state.fieldErrors?.[f]?.[0];
  const val = (f: QuoteField) => state.values?.[f] ?? "";
  const aria = (f: QuoteField) => ({
    "aria-invalid": err(f) ? true : undefined,
    "aria-describedby": err(f) ? `${f}-error` : undefined,
  });

  return (
    <form
      action={formAction}
      noValidate
      className="space-y-5 rounded-lg border border-sky-300/20 bg-[#0b1f3a]/85 p-6 text-white shadow-[0_16px_40px_rgba(2,8,20,0.45)] backdrop-blur-md"
    >
      {state.status === "success" && (
        <div role="status" className="rounded-[4px] border-l-4 border-[#38bdf8] bg-[#061224] p-4 text-white">
          <p className="font-medium">{state.message}</p>
          {state.whatsappUrl && (
            <p className="mt-2 text-sm text-slate-300">
              Want to send the same details on WhatsApp too?{" "}
              <a
                href={state.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#38bdf8] underline underline-offset-4"
              >
                Open WhatsApp
              </a>
            </p>
          )}
        </div>
      )}

      {state.status === "error" && state.message && (
        <div role="alert" className="rounded-[4px] border-l-4 border-sky-400 bg-[#061224] p-4 text-white">
          <p className="font-medium">{state.message}</p>
          {state.whatsappUrl && (
            <p className="mt-3">
              <a
                href={state.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnOutline} !px-4 !py-2 !text-sm`}
              >
                Send on WhatsApp instead
              </a>
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={err("name")}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={val("name")}
            className={inputClass}
            {...aria("name")}
          />
        </Field>
        <Field id="phone" label="Phone or WhatsApp" error={err("phone")}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            placeholder="+94 77 123 4567"
            defaultValue={val("phone")}
            className={inputClass}
            {...aria("phone")}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="email" label="Email" optional error={err("email")}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={val("email")}
            className={inputClass}
            {...aria("email")}
          />
        </Field>
        <Field id="service" label="Service" error={err("service")}>
          <select
            id="service"
            name="service"
            required
            defaultValue={val("service") || "not-sure"}
            className={inputClass}
            {...aria("service")}
          >
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value} className="bg-[#061224] text-white">
                {o.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="location" label="Site location" optional error={err("location")}>
        <input
          id="location"
          name="location"
          type="text"
          placeholder="Town or area, for example Hikkaduwa"
          defaultValue={val("location")}
          className={inputClass}
          {...aria("location")}
        />
      </Field>

      <Field id="message" label="What needs doing" error={err("message")}>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          defaultValue={val("message")}
          className={inputClass}
          {...aria("message")}
        />
      </Field>

      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <button type="submit" disabled={pending} className={`${btnPrimary} disabled:cursor-wait disabled:opacity-70`}>
        {pending ? "Sending" : "Send quote request"}
      </button>
    </form>
  );
}