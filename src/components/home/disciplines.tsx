import Link from "next/link";
import { services } from "@/data/company";
import { textLink } from "@/components/ui";
import { ThreePhaseBusbarSchematic } from "@/components/schematics/three-phase-busbar-schematic";
import { EarthingPitSchematic } from "@/components/schematics/earthing-pit-schematic";

const byId = (id: (typeof services)[number]["id"]) =>
  services.find((s) => s.id === id)!;

const electrical = byId("electrical-wiring");
const lightning = byId("lightning-earthing");
const compact = [byId("cctv-security"), byId("plumbing-sanitation"), byId("maintenance")];

/** The five disciplines after the flagship. Two carry engineering drawings. */
export function Disciplines() {
  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="border-b border-hairline"
    >
      <div className="wrap py-20 lg:py-28">
        <h2
          id="disciplines-heading"
          className="max-w-[20ch] text-4xl font-semibold leading-[1.05] sm:text-5xl"
        >
          Five more disciplines under the same registration
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-px border border-hairline bg-hairline">
          {/* Electrical wiring: text left, busbar drawing right */}
          <article className="grid grid-cols-1 bg-canvas lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-4 lg:flex lg:flex-col lg:justify-center">
              <h3 className="text-2xl font-semibold">{electrical.name}</h3>
              <p className="mt-3 max-w-[56ch] leading-relaxed text-ink-muted">
                {electrical.summary}
              </p>
              <p className="mt-4 font-mono text-sm">{electrical.scope.join(", ")}</p>
              <p className="mt-5">
                <Link href={electrical.pagePath} className={`${textLink} font-medium`}>
                  Electrical contractors, Galle &amp; Hikkaduwa
                </Link>
              </p>
            </div>
            <div className="border-t border-hairline lg:col-span-8 lg:border-l lg:border-t-0">
              <div
                className="bg-blueprint overflow-x-auto"
                role="region"
                tabIndex={0}
                aria-label="3-phase distribution busbar diagram. Scrolls sideways on narrow screens."
              >
                <ThreePhaseBusbarSchematic className="block h-auto w-full min-w-[680px]" />
              </div>
              <p className="border-t border-hairline px-6 py-3 font-mono text-xs text-ink-muted">
                3-phase distribution busbar. Illustrative, not to scale.
              </p>
            </div>
          </article>

          {/* Lightning and earthing: earth pit drawing left, text right */}
          <article className="grid grid-cols-1 bg-canvas lg:grid-cols-12">
            <div className="order-2 border-t border-hairline lg:order-1 lg:col-span-7 lg:border-r lg:border-t-0">
              <div
                className="bg-blueprint overflow-x-auto"
                role="region"
                tabIndex={0}
                aria-label="Copper earthing pit cross-section. Scrolls sideways on narrow screens."
              >
                <EarthingPitSchematic className="block h-auto w-full min-w-[520px]" />
              </div>
              <p className="border-t border-hairline px-6 py-3 font-mono text-xs text-ink-muted">
                Copper earthing pit, section. Illustrative, not to scale.
              </p>
            </div>
            <div className="order-1 p-6 sm:p-8 lg:order-2 lg:col-span-5 lg:flex lg:flex-col lg:justify-center">
              <h3 className="text-2xl font-semibold">{lightning.name}</h3>
              <p className="mt-3 max-w-[56ch] leading-relaxed text-ink-muted">
                {lightning.summary} The pit section shows the arrangement:
                copper rod, low-resistance backfill and a test link inside an
                inspection chamber.
              </p>
              <p className="mt-4 font-mono text-sm">
                {lightning.referenceStandards.join(" / ")}
              </p>
              <p className="mt-5">
                <Link href={lightning.pagePath} className={`${textLink} font-medium`}>
                  Lightning protection &amp; copper earthing
                </Link>
              </p>
            </div>
          </article>

          {/* CCTV, plumbing, maintenance as ruled rows, not a card grid */}
          <ul className="bg-canvas">
            {compact.map((s) => (
              <li
                key={s.id}
                className="grid gap-2 border-b border-hairline px-6 py-5 last:border-b-0 sm:px-8 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <h3 className="text-xl font-semibold lg:col-span-4">{s.name}</h3>
                <p className="leading-relaxed text-ink-muted lg:col-span-5">{s.summary}</p>
                <p className="lg:col-span-3 lg:text-right">
                  <Link href={s.pagePath} className={`${textLink} font-medium`}>
                    {s.shortName} scope
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
