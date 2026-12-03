import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/site/page-header";
import { QuoteForm } from "@/components/contact/quote-form";
import { WhatsAppBuilder } from "@/components/contact/whatsapp-builder";
import { textLink } from "@/components/ui";
import {
  company,
  formatCoordinates,
  mailtoHref,
  mapsHref,
  telHref,
  whatsappHref,
} from "@/data/company";
import { pageGraph } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const TITLE = "Contact LASER | Site Inspection & Quote, Hikkaduwa, Galle";
const DESCRIPTION =
  "Request a site inspection and quote from LASER Electricals & Engineering Service in Hikkaduwa. Call, WhatsApp or use the form. Reg. G/14/3964.";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: TITLE,
  description: DESCRIPTION,
});

export default function ContactPage() {
  const { address, geo, contact } = company;

  return (
    <main>
      <PageHeader
        crumb="Contact"
        title="Request a site inspection and quote"
        lead="Send the site details through the form, or build a WhatsApp message and send it instantly. Both go to the team in Hikkaduwa."
      />

      <section aria-label="Quote request and WhatsApp inquiry" className="border-b border-hairline">
        <div className="wrap grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="relative lg:col-span-7">
            <h2 className="text-3xl font-semibold leading-[1.08] sm:text-4xl">Quote request form</h2>
            <p className="mt-3 max-w-[56ch] text-ink-muted">
              Name and phone are required. Add the site location and a short
              description so the inspection can be planned.
            </p>
            <div className="mt-8">
              <QuoteForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-t-4 border-voltage bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-semibold">Instant WhatsApp inquiry</h2>
              <p className="mt-2 text-sm text-ink-muted">
                Fill in what you know. The message updates as you type and opens in WhatsApp, ready to send.
              </p>
              <div className="mt-6">
                <WhatsAppBuilder />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="location" aria-labelledby="location-heading" className="border-b border-hairline">
        <div className="wrap grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-5">
            <h2 id="location-heading" className="text-3xl font-semibold leading-[1.08] sm:text-4xl">
              Office and location
            </h2>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-ink-muted">
              {address.oneLine}.
            </p>
          </div>

          <table className="w-full border-collapse text-left lg:col-span-7">
            <caption className="sr-only">LASER Electricals &amp; Engineering Service contact details and coordinates</caption>
            <tbody>
              {[
                ["Address", <span key="a">{address.oneLine}</span>],
                ["Latitude", <span key="lat" className="font-mono">{geo.latitude}° N</span>],
                ["Longitude", <span key="lng" className="font-mono">{geo.longitude}° E</span>],
                [
                  "Map",
                  <a key="map" href={mapsHref} target="_blank" rel="noopener noreferrer" className={`${textLink} font-mono`}>
                    {formatCoordinates()}
                  </a>,
                ],
                [
                  "Phone",
                  <span key="ph" className="flex flex-wrap gap-x-5 gap-y-1 font-mono">
                    {contact.phones.map((p) => (
                      <a key={p.e164} href={telHref(p)} className={textLink}>{p.display}</a>
                    ))}
                  </span>,
                ],
                [
                  "WhatsApp",
                  <span key="wa" className="flex flex-wrap gap-x-5 gap-y-1 font-mono">
                    {contact.phones.map((p) => (
                      <a key={p.e164} href={whatsappHref(p)} target="_blank" rel="noopener noreferrer" className={textLink}>
                        {p.display}
                      </a>
                    ))}
                  </span>,
                ],
                [
                  "Email",
                  <a key="em" href={mailtoHref} className={`${textLink} font-mono`}>{contact.email}</a>,
                ],
                ["Gov. Reg. No.", <span key="reg" className="font-mono">{company.governmentRegistrationNo}</span>],
              ].map(([label, value], i) => (
                <tr key={i} className="border-b border-hairline first:border-t-2 first:border-t-ink">
                  <th scope="row" className="w-36 py-3 pr-4 text-sm font-medium text-ink-muted">{label}</th>
                  <td className="py-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <JsonLd
        data={pageGraph({
          path: "/contact",
          name: TITLE,
          description: DESCRIPTION,
          pageType: "ContactPage",
          trail: [
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ],
        })}
      />
    </main>
  );
}
