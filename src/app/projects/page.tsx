import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { InternationalPlot } from "@/components/home/international-plot";
import { PageHeader } from "@/components/site/page-header";
import { textLink } from "@/components/ui";
import {
  broadcastClients,
  internationalExperience,
  services,
} from "@/data/company";
import { pageGraph } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const TITLE = "Projects: Sri Lankan TV Broadcast & Overseas Work | LASER";
const DESCRIPTION =
  "Broadcast engineering for Sirasa TV, Siyatha TV, Supreme TV and Shraddha TV, plus work in Dubai (UAE), the Maldives and Myanmar. Reg. G/14/3964.";

export const metadata: Metadata = pageMetadata({
  path: "/projects",
  title: TITLE,
  description: DESCRIPTION,
});

const flagship = services.find((s) => s.flagship)!;

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader
        crumb="Projects"
        title="Broadcast networks and overseas work"
        lead="Verified Sri Lankan broadcast clients and the countries where LASER has worked. This record lists confirmed clients and locations only."
      />

      <section aria-labelledby="clients-heading" className="border-b border-hairline">
        <div className="wrap grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-5">
            <h2 id="clients-heading" className="text-3xl font-semibold leading-[1.08] sm:text-4xl">
              Sri Lankan broadcast clients
            </h2>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-ink-muted">
              Telecommunication and broadcast engineering is the flagship
              discipline. The scope on a broadcast site is set out on the{" "}
              <Link href={flagship.pagePath} className={textLink}>
                telecom and broadcast page
              </Link>
              .
            </p>
          </div>
          <table className="w-full border-collapse text-left lg:col-span-7">
            <caption className="sr-only">Verified Sri Lankan broadcast clients</caption>
            <thead>
              <tr className="border-y-2 border-ink text-sm">
                <th scope="col" className="py-3 pr-4 font-medium">Client</th>
                <th scope="col" className="py-3 pr-4 font-medium">Sector</th>
                <th scope="col" className="py-3 font-medium">Country</th>
              </tr>
            </thead>
            <tbody>
              {broadcastClients.map((c) => (
                <tr key={c.name} className="border-b border-hairline">
                  <th scope="row" className="py-4 pr-4 font-heading text-lg font-semibold">{c.name}</th>
                  <td className="py-4 pr-4">{c.sector}</td>
                  <td className="py-4">{c.country}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="intl-heading" className="border-b border-hairline">
        <div className="wrap grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-5">
            <h2 id="intl-heading" className="text-3xl font-semibold leading-[1.08] sm:text-4xl">
              International experience
            </h2>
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
          </div>
          <figure className="self-start border border-hairline lg:col-span-7">
            <div className="overflow-x-auto" role="region" tabIndex={0} aria-label="Overseas experience position plot. Scrolls sideways on narrow screens.">
              <InternationalPlot className="block h-auto w-full min-w-[520px]" />
            </div>
            <figcaption className="border-t border-hairline px-4 py-3 font-mono text-xs text-ink-muted">
              Country-level positions on a latitude and longitude grid. Not project sites.
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="detail-heading">
        <div className="wrap py-16 lg:py-20">
          <h2 id="detail-heading" className="text-2xl font-semibold">Detail on a specific project</h2>
          <p className="mt-3 max-w-[62ch] leading-relaxed text-ink-muted">
            Site-level detail is discussed directly. Use the{" "}
            <Link href="/contact" className={textLink}>contact page</Link> to ask about a
            particular broadcast site or overseas project.
          </p>
        </div>
      </section>

      <JsonLd
        data={pageGraph({
          path: "/projects",
          name: TITLE,
          description: DESCRIPTION,
          pageType: "CollectionPage",
          serviceIds: [flagship.id],
          trail: [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ],
          extra: [
            {
              "@type": "ItemList",
              name: "Sri Lankan broadcast clients",
              itemListElement: broadcastClients.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: { "@type": "Organization", name: c.name, description: c.sector },
              })),
            },
          ],
        })}
      />
    </main>
  );
}
