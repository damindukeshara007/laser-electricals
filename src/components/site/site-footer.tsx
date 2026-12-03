import Link from "next/link";
import {
  company,
  formatCoordinates,
  mailtoHref,
  mapsHref,
  services,
  telHref,
  whatsappHref,
} from "@/data/company";
import { btnOutlineLight, btnPrimary } from "@/components/ui";

const WHATSAPP_MESSAGE =
  "Hello LASER Electricals, I would like a site inspection and quote for: ";

/** Page ending: direct WhatsApp and quote CTA, then contact and site links. */
export function SiteFooter() {
  const [primary, secondary] = company.contact.phones;
  const servicePages = Array.from(
    new Map(services.map((s) => [s.pagePath, s])).values(),
  );

  return (
    <footer id="quote" className="border-t border-hairline bg-[#040d1a] text-ink">
      <div className="wrap py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="max-w-[16ch] font-heading text-4xl font-semibold leading-[1.05] sm:text-6xl">
              Tell us where the site is and what needs doing.
            </h2>
            <p className="mt-6 max-w-prose text-lg text-ink-muted">
              Send the location and scope on WhatsApp, or request a site
              inspection and quote.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:pt-3">
            <a
              href={whatsappHref(primary, WHATSAPP_MESSAGE)}
              className={`${btnPrimary} justify-between! gap-4`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>WhatsApp</span>
              <span className="font-mono text-sm">{primary.display}</span>
            </a>
            <a
              href={whatsappHref(secondary, WHATSAPP_MESSAGE)}
              className={`${btnOutlineLight} justify-between! gap-4`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>WhatsApp</span>
              <span className="font-mono text-sm">{secondary.display}</span>
            </a>
            <Link href="/contact" className={`${btnOutlineLight} justify-between! gap-4`}>
              <span>Request site inspection and quote</span>
            </Link>
            <p className="pt-2 text-sm text-ink-muted">
              Prefer a call?{" "}
              <a href={telHref(primary)} className="font-mono underline underline-offset-4 hover:text-voltage-bright">
                {primary.display}
              </a>{" "}
              or{" "}
              <a href={mailtoHref} className="font-mono underline underline-offset-4 hover:text-voltage-bright">
                {company.contact.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-hairline pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <address className="not-italic lg:col-span-5">
            <p className="font-heading text-lg font-semibold">{company.legalName}</p>
            <p className="mt-3 max-w-xs text-ink-muted">{company.address.oneLine}</p>
            <a
              href={mapsHref}
              className="mt-3 inline-block font-mono text-sm underline decoration-hairline underline-offset-4 hover:text-voltage-bright hover:decoration-voltage-bright"
              target="_blank"
              rel="noopener noreferrer"
            >
              {formatCoordinates()}
            </a>
          </address>

          <nav aria-label="Services" className="lg:col-span-4">
            <p className="font-heading text-lg font-semibold">Services</p>
            <ul className="mt-3 space-y-2 text-ink-muted">
              {servicePages.map((s) => (
                <li key={s.pagePath}>
                  <Link href={s.pagePath} className="hover:text-voltage-bright hover:underline hover:underline-offset-4">
                    {s.pagePath === "/services/cctv-plumbing-maintenance"
                      ? "CCTV, Plumbing & Maintenance"
                      : s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-3">
            <p className="font-heading text-lg font-semibold">Company</p>
            <ul className="mt-3 space-y-2 text-ink-muted">
              <li><Link href="/projects" className="hover:text-voltage-bright hover:underline hover:underline-offset-4">Projects</Link></li>
              <li><Link href="/about" className="hover:text-voltage-bright hover:underline hover:underline-offset-4">About</Link></li>
              <li><Link href="/contact" className="hover:text-voltage-bright hover:underline hover:underline-offset-4">Contact</Link></li>
            </ul>
          </nav>
        </div>

        <p className="mt-12 flex flex-wrap justify-between gap-2 border-t border-hairline pt-6 font-mono text-xs text-ink-muted">
          <span>
            &copy; {new Date().getFullYear()} {company.legalName}
          </span>
          <span>Gov. Reg. No. {company.governmentRegistrationNo}</span>
        </p>
      </div>
    </footer>
  );
}