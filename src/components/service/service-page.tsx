import Link from "next/link";
import {
  broadcastClients,
  company,
  internationalExperience,
  routeFor,
  services,
} from "@/data/company";
import type { ServicePageContent } from "@/data/service-pages";
import { pageGraph } from "@/lib/jsonld";
import { JsonLd } from "@/components/json-ld";
import { textLink } from "@/components/ui";
import { TitleBlock } from "@/components/home/title-block";
import { BroadcastTowerSchematic } from "@/components/schematics/broadcast-tower-schematic";
import { ThreePhaseBusbarSchematic } from "@/components/schematics/three-phase-busbar-schematic";
import { EarthingPitSchematic } from "@/components/schematics/earthing-pit-schematic";
import { CtaBar } from "./cta-bar";
import { Faq } from "./faq";
import { ServiceSpecTable } from "./spec-table";

const DRAWINGS = {
  broadcast: {
    subject: "Broadcast transmission and tower power",
    label: "Broadcast transmission and tower power schematic",
    Component: BroadcastTowerSchematic,
    className: "block h-auto w-full min-w-[880px]",
  },
  busbar: {
    subject: "3-phase distribution busbar",
    label: "3-phase distribution busbar diagram",
    Component: ThreePhaseBusbarSchematic,
    className: "block h-auto w-full min-w-[680px]",
  },
  earthing: {
    subject: "Copper earthing pit, section",
    label: "Copper earthing pit cross-section",
    Component: EarthingPitSchematic,
    className: "mx-auto block h-auto w-full min-w-[520px] max-w-[820px]",
  },
} as const;

export function ServicePage({ content }: { content: ServicePageContent }) {
  const trail = [
    { name: "Home", path: "/" },
    { name: content.breadcrumbLabel, path: content.path },
  ] as const;

  const isTelecom = content.serviceIds.includes("telecom-broadcast");
  const drawing = content.drawing ? DRAWINGS[content.drawing] : undefined;
  const topic = services.find((s) => s.id === content.serviceIds[0])?.name ?? content.breadcrumbLabel;

  return (
    <main>
      {/* Header */}
      <section aria-labelledby="page-heading" className="border-b border-hairline">
        <div className="wrap pb-12 pt-8 lg:pb-16">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
            <ol className="flex flex-wrap gap-x-2">
              <li>
                <Link href="/" className="underline decoration-hairline underline-offset-4 hover:decoration-voltage">
                  Home
                </Link>
                <span aria-hidden="true" className="pl-2">/</span>
              </li>
              <li aria-current="page">{content.breadcrumbLabel}</li>
            </ol>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <h1
                id="page-heading"
                className="text-[clamp(2.1rem,4.6vw,4rem)] font-semibold leading-[1.04]"
              >
                {content.h1}
              </h1>
              <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-muted">
                {content.lead}
              </p>
            </div>
            <dl className="self-end border-t-2 border-ink lg:col-span-4">
              {[
                { k: "Gov. Reg. No.", v: company.governmentRegistrationNo, mono: true },
                { k: "Principal", v: company.leadership.title },
                { k: "Experience", v: "25+ years" },
                { k: "Based", v: `${company.address.neighbourhood}, ${company.address.city}` },
              ].map((row) => (
                <div key={row.k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-hairline py-3">
                  <dt className="text-sm text-ink-muted">{row.k}</dt>
                  <dd className={row.mono ? "font-mono" : ""}>{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CtaBar topic={topic} />

      {/* Scope */}
      <section aria-labelledby="scope-heading" className="border-b border-hairline">
        <div className="wrap grid grid-cols-1 gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="space-y-4 lg:col-span-5">
            <h2 id="scope-heading" className="text-3xl font-semibold leading-[1.08] sm:text-4xl">
              {content.scopeHeading}
            </h2>
            {content.intro.map((p) => (
              <p key={p} className="max-w-[56ch] leading-relaxed text-ink-muted">
                {p}
              </p>
            ))}
          </div>
          <ul className="border-t-2 border-ink lg:col-span-7">
            {content.scope.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-1 gap-1 border-b border-hairline py-5 sm:grid-cols-[14rem_1fr] sm:gap-8"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="leading-relaxed text-ink-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Drawing */}
      {drawing && (
        <section aria-label="Engineering drawing" className="border-b border-hairline">
          <div className="wrap py-16 lg:py-20">
            <figure className="border border-hairline">
              <div
                role="region"
                tabIndex={0}
                aria-label={`${drawing.label}. Scrolls sideways on narrow screens.`}
                className="bg-blueprint overflow-x-auto"
              >
                <drawing.Component trigger="view" className={drawing.className} />
              </div>
              <figcaption>
                <TitleBlock subject={drawing.subject} />
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* Specification table */}
      <section id="specification" aria-labelledby="spec-heading" className="border-b border-hairline">
        <div className="wrap py-20 lg:py-24">
          <h2 id="spec-heading" className="text-4xl font-semibold leading-[1.05] sm:text-5xl">
            Technical specification
          </h2>
          <div className="mt-10">
            <ServiceSpecTable spec={content.spec} />
          </div>
          <p className="mt-4 max-w-[70ch] text-sm text-ink-muted">
            Reference standards are the published frameworks for this work.
            Site-specific requirements are confirmed at inspection.
          </p>
        </div>
      </section>

      {/* Coverage */}
      <section aria-labelledby="coverage-heading" className="border-b border-hairline">
        <div className="wrap grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-5">
            <h2 id="coverage-heading" className="text-3xl font-semibold leading-[1.08] sm:text-4xl">
              {content.coverageHeading}
            </h2>
            <p className="mt-4 max-w-[56ch] leading-relaxed text-ink-muted">{content.coverage}</p>
          </div>
          <ul className="flex flex-wrap content-start gap-2 lg:col-span-7">
            {(isTelecom
              ? [
                  ...broadcastClients.map((c) => c.name),
                  ...internationalExperience.map((e) => e.place),
                ]
              : company.serviceAreas
            ).map((name) => (
              <li key={name} className="hairline px-3 py-1.5 font-mono text-sm">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq faqs={content.faqs} />

      {/* Related */}
      <section aria-labelledby="related-heading">
        <div className="wrap py-16 lg:py-20">
          <h2 id="related-heading" className="text-2xl font-semibold">
            Related
          </h2>
          <ul className="mt-6 border-t-2 border-ink">
            {content.related.map((path) => (
              <li key={path} className="border-b border-hairline py-4">
                <Link href={path} className={`${textLink} font-medium`}>
                  {routeFor(path).label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd
        data={pageGraph({
          path: content.path,
          name: content.metadata.title,
          description: content.metadata.description,
          trail,
          serviceIds: content.serviceIds,
          faqs: content.faqs,
        })}
      />
    </main>
  );
}
