import Link from "next/link";
import { services } from "@/data/company";
import { textLink } from "@/components/ui";

/** Machine-readable capability table covering all six disciplines. */
export function SpecTable() {
  return (
    <section
      id="specification"
      aria-labelledby="spec-heading"
      className="border-b border-hairline"
    >
      <div className="wrap py-20 lg:py-28">
        <h2 id="spec-heading" className="text-4xl font-semibold leading-[1.05] sm:text-5xl">
          Technical specification
        </h2>
        <p className="mt-4 max-w-[60ch] text-ink-muted">
          Disciplines, work covered and the published frameworks each one is
          engineered against.
        </p>

        <div className="mt-10 overflow-x-auto" role="region" tabIndex={0} aria-label="Technical specification table. Scrolls sideways on narrow screens.">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <caption className="sr-only">
              LASER Electricals &amp; Engineering Service disciplines, work
              covered, reference standards and scope pages
            </caption>
            <thead>
              <tr className="border-y-2 border-ink text-sm">
                <th scope="col" className="w-[24%] py-3 pr-4 font-medium">Discipline</th>
                <th scope="col" className="w-[34%] py-3 pr-4 font-medium">Work covered</th>
                <th scope="col" className="w-[30%] py-3 pr-4 font-medium">Reference standards</th>
                <th scope="col" className="py-3 font-medium">Scope page</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr
                  key={s.id}
                  className={`border-b border-hairline align-top ${
                    s.flagship ? "shadow-[inset_4px_0_0_var(--color-voltage)]" : ""
                  }`}
                >
                  <th scope="row" className={`py-4 pr-4 font-heading font-semibold ${s.flagship ? "pl-4" : ""}`}>
                    {s.name}
                    {s.flagship && (
                      <span className="mt-1 block font-sans text-xs font-normal text-ink-muted">
                        Flagship
                      </span>
                    )}
                  </th>
                  <td className="py-4 pr-4 text-sm leading-relaxed">
                    {s.scope.join("; ")}
                  </td>
                  <td className="py-4 pr-4 font-mono text-sm leading-relaxed">
                    {s.referenceStandards.length > 0 ? (
                      <ul className="space-y-1">
                        {s.referenceStandards.map((std) => (
                          <li key={std}>{std}</li>
                        ))}
                      </ul>
                    ) : (
                      <span className="font-sans text-ink-muted">Set per site at inspection</span>
                    )}
                  </td>
                  <td className="py-4 text-sm">
                    <Link
                      href={s.pagePath}
                      className={textLink}
                      aria-label={`${s.name} scope page`}
                    >
                      View scope
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-[70ch] text-sm text-ink-muted">
          Reference standards are the published frameworks for each discipline.
          Site-specific requirements are confirmed at inspection.
        </p>
      </div>
    </section>
  );
}
