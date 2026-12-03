"use client";

import { useState } from "react";
import { company, whatsappHref } from "@/data/company";
import { btnPrimary } from "@/components/ui";
import { serviceLabel, serviceOptions } from "@/lib/quote-schema";
import { buildWhatsAppMessage } from "@/lib/whatsapp";

const inputClass =
  "mt-1.5 w-full rounded-[4px] border border-sky-300/25 bg-[#061224] px-3 py-3 text-base text-white placeholder:text-slate-400 focus:border-[#38bdf8] focus:outline-none";

/** Builds a pre-filled WhatsApp message live. Works without the server. */
export function WhatsAppBuilder() {
  const [service, setService] = useState("not-sure");
  const [location, setLocation] = useState("");
  const [details, setDetails] = useState("");
  const [phoneIndex, setPhoneIndex] = useState(0);

  const phone = company.contact.phones[phoneIndex];
  const message = buildWhatsAppMessage({
    service: service === "not-sure" ? undefined : serviceLabel(service),
    location,
    details,
  });

  return (
    <div className="space-y-4 rounded-lg border border-sky-300/20 bg-[#0b1f3a]/85 p-5 text-white shadow-[0_16px_40px_rgba(2,8,20,0.45)] backdrop-blur-md">
      <div>
        <label htmlFor="wa-service" className="text-sm font-medium text-slate-200">
          Service
        </label>
        <select
          id="wa-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={inputClass}
        >
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value} className="bg-[#061224] text-white">
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="wa-location" className="text-sm font-medium text-slate-200">
          Site location
        </label>
        <input
          id="wa-location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          maxLength={120}
          placeholder="Town or area"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="wa-details" className="text-sm font-medium text-slate-200">
          What needs doing
        </label>
        <textarea
          id="wa-details"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          maxLength={500}
          rows={3}
          placeholder="Describe tower, wiring, earthing, CCTV, or maintenance work..."
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="wa-number" className="text-sm font-medium text-slate-200">
          Send to
        </label>
        <select
          id="wa-number"
          value={phoneIndex}
          onChange={(e) => setPhoneIndex(Number(e.target.value))}
          className={`${inputClass} font-mono`}
        >
          {company.contact.phones.map((p, i) => (
            <option key={p.e164} value={i} className="bg-[#061224] text-white">
              {p.display}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-sm font-medium text-slate-200">Message preview</p>
        <output className="mt-1.5 block whitespace-pre-wrap rounded-[4px] border border-sky-300/20 bg-[#061224] p-3 text-sm leading-relaxed text-slate-100">
          {message}
        </output>
      </div>

      <a
        href={whatsappHref(phone, message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btnPrimary} w-full`}
      >
        Open WhatsApp
      </a>
    </div>
  );
}