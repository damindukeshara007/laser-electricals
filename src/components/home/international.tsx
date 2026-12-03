import Link from "next/link";
import { internationalExperience } from "@/data/company";
import { textLink } from "@/components/ui";
import { InternationalPlot } from "./international-plot";

export function International() {
  return (
    <section
      id="international"
      aria-labelledby="intl-heading"
      className="border-b border-hairline"
    >
      <div className="wrap py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="intl-heading" className="text-4xl font-semibold leading-[1.05] sm:text-5xl">
              Work in Dubai, the Maldives and Myanmar
            </h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-muted">
              Overseas experience sits alongside the Sri Lankan broadcast work.
              The projects record collects it.
            </p>

            <table className="mt-8 w-full border-collapse text-left">
              <caption className="sr-only">Overseas experience by place and country</caption>
              <thead>
                <tr className="border-y-2 border-ink text-sm">
                  <th scope="col" className="py-3 pr-4 font-medium">Place</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Country</th>
                  <th scope="col" className="py-3 font-medium">ISO</th>
                </tr>
              </thead>
              <tbody>
                {internationalExperience.map((e) => (
                  <tr key={e.countryCode} className="border-b border-hairline">
                    <th scope="row" className="py-3 pr-4 font-heading font-semibold">{e.place}</th>
                    <td className="py-3 pr-4">{e.country}</td>
                    <td className="py-3 font-mono text-sm">{e.countryCode}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-6">
              <Link href="/projects" className={`${textLink} font-medium`}>
                Projects and international record
              </Link>
            </p>
          </div>

          <figure className="self-start border border-hairline lg:col-span-7">
            <div className="overflow-x-auto bg-canvas" role="region" tabIndex={0} aria-label="Overseas experience position plot. Scrolls sideways on narrow screens.">
              <InternationalPlot className="block h-auto w-full min-w-[520px]" />
            </div>
            <figcaption className="border-t border-hairline px-4 py-3 font-mono text-xs text-ink-muted">
              Country-level positions on a latitude and longitude grid. Not project sites.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
