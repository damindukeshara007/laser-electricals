import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/site/page-header";
import { textLink } from "@/components/ui";
import {
  broadcastClients,
  company,
  formatCoordinates,
  internationalExperience,
  mailtoHref,
  mapsHref,
  services,
  telHref,
} from "@/data/company";
import { pageGraph } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const TITLE = "About LASER Electricals | NVQ Master Electrician, G/14/3964";
const DESCRIPTION =
  "LASER Electricals & Engineering Service, Hikkaduwa: led by an NVQ Certified Master Electrician, 25+ years in the field. Gov. Reg. G/14/3964.";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: TITLE,
  description: DESCRIPTION,
});


export default function AboutPage() {
  const { leadership, address, contact } = company;

  const facts: readonly [string, React.ReactNode][] = [
    ["Legal name", company.legalName],
    ["Government registration no.", <span key="r" className="font-mono">{company.governmentRegistrationNo}</span>],
    ["Principal", leadership.title],
    ["Certification", `${leadership.certification} (National Vocational Qualification)`],
    ["Field experience", "25+ years"],
    ["Flagship discipline", company.flagship],
    ["Broadcast clients", broadcastClients.map((c) => c.name).join(", ")],
    ["Overseas experience", internationalExperience.map((e) => `${e.place} (${e.countryCode})`).join(", ")],
    ["Address", address.oneLine],
    [
      "Coordinates",
      <a key="c" href={mapsHref} target="_blank" rel="noopener noreferrer" className={`${textLink} font-mono`}>
        {formatCoordinates()}
      </a>,
    ],
    [
      "Phone / WhatsApp",
      <span key="p" className="flex flex-wrap gap-x-5 gap-y-1 font-mono">
        {contact.phones.map((p) => (
          <a key={p.e164} href={telHref(p)} className={textLink}>{p.display}</a>
        ))}
      </span>,
    ],
    ["Email", <a key="e" href={mailtoHref} className={`${textLink} font-mono`}>{contact.email}</a>],
  ];

  return (
    <main>
      <PageHeader
        crumb="About"
        title="An NVQ master electrician's engineering business"
        lead="LASER Electricals & Engineering Service is a registered business in Narigama, Hikkaduwa, specialising in telecommunication and broadcast engineering."
      />

      <section aria-labelledby="who-heading" className="border-b border-hairline">
        <div className="wrap grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="space-y-4 lg:col-span-5">
            <h2 id="who-heading" className="text-3xl font-semibold leading-[1.08] sm:text-4xl">
              Who leads the work
            </h2>
            <p className="max-w-[56ch] leading-relaxed text-ink-muted">
              The business is led by an NVQ Certified Master Electrician with
              25+ years of field experience. It is registered with the
              government as <span className="font-mono">{company.governmentRegistrationNo}</span>.
            </p>
            <p className="max-w-[56ch] leading-relaxed text-ink-muted">
              The flagship discipline is telecommunication and broadcast
              engineering, with verified Sri Lankan broadcast clients Sirasa TV,
              Siyatha TV, Supreme TV and Shraddha TV, and overseas experience in
              Dubai, the Maldives and Myanmar.
            </p>
          </div>

          <table className="w-full border-collapse text-left lg:col-span-7">
            <caption className="sr-only">LASER Electricals &amp; Engineering Service: credentials and contact facts</caption>
            <tbody>
              {facts.map(([label, value]) => (
                <tr key={label} className="border-b border-hairline first:border-t-2 first:border-t-ink">
                  <th scope="row" className="w-44 py-3 pr-4 align-top text-sm font-medium text-ink-muted">{label}</th>
                  <td className="py-3 leading-relaxed">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="disc-heading" className="border-b border-hairline">
        <div className="wrap py-16 lg:py-20">
          <h2 id="disc-heading" className="text-3xl font-semibold leading-[1.08] sm:text-4xl">
            Six disciplines, one registration
          </h2>
          <ul className="mt-8 border-t-2 border-ink">
            {services.map((s) => (
              <li key={s.id} className="grid grid-cols-1 gap-1 border-b border-hairline py-4 sm:grid-cols-12 sm:gap-8">
                <h3 className="text-lg font-semibold sm:col-span-5">
                  {s.name}
                  {s.flagship && <span className="ml-2 font-sans text-sm font-normal text-ink-muted">Flagship</span>}
                </h3>
                <p className="leading-relaxed text-ink-muted sm:col-span-5">{s.summary}</p>
                <p className="sm:col-span-2 sm:text-right">
                  <Link href={s.pagePath} className={`${textLink} text-sm font-medium`} aria-label={`${s.name} scope page`}>
                    Scope page
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="areas-heading">
        <div className="wrap grid grid-cols-1 gap-8 py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <h2 id="areas-heading" className="text-3xl font-semibold leading-[1.08] sm:text-4xl lg:col-span-5">
            Where LASER works
          </h2>
          <ul className="flex flex-wrap content-start gap-2 lg:col-span-7">
            {company.serviceAreas.map((a) => (
              <li key={a} className="hairline px-3 py-1.5 font-mono text-sm">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd
        data={pageGraph({
          path: "/about",
          name: TITLE,
          description: DESCRIPTION,
          pageType: "AboutPage",
          trail: [
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ],
        })}
      />
    </main>
  );
}
