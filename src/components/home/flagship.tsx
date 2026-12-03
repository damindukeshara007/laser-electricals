import Link from "next/link";
import { company } from "@/data/company";
import { btnPrimary } from "@/components/ui";

/** Scope by physical position, tower top to studio link. Matches the hero drawing. */
const SCOPE_BY_POSITION = [
  {
    position: "Tower top",
    work: "Aviation obstruction lighting and the lightning air terminal.",
    discipline: "Telecom & Broadcast, Lightning & Earthing",
  },
  {
    position: "Antenna level",
    work: "RF antenna installation.",
    discipline: "Telecom & Broadcast",
  },
  {
    position: "Tower run",
    work: "Tower rigging and RF feeder installation.",
    discipline: "Telecom & Broadcast",
  },
  {
    position: "Transmitter building",
    work: "Broadcast engineering for the exciter, RF amplifier and filter chain, and the mains, standby generator and UPS supply behind it.",
    discipline: "Telecom & Broadcast, Electrical Wiring",
  },
  {
    position: "Ground",
    work: "Down conductor and copper earthing at the tower base.",
    discipline: "Lightning & Earthing",
  },
  {
    position: "Studio link",
    work: "Fibre optic splicing for the programme feed.",
    discipline: "Telecom & Broadcast",
  },
] as const;

export function Flagship() {
  return (
    <section
      id="telecom-broadcast"
      aria-labelledby="flagship-heading"
      className="border-b border-hairline"
    >
      <div className="wrap py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="self-start border-l-4 border-voltage pl-6 lg:sticky lg:top-28 lg:col-span-5">
            <h2
              id="flagship-heading"
              className="text-4xl font-semibold leading-[1.04] sm:text-5xl"
            >
              Telecommunication &amp; Broadcast Engineering
            </h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed">
              A broadcast site is one system. The tower, the RF feeder, the
              transmitter supply and the earthing share the same fault paths,
              so they are specified together.
            </p>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-ink-muted">
              LASER carries all of these scopes under one registration,{" "}
              <span className="font-mono">{company.governmentRegistrationNo}</span>
              , led by an {company.leadership.title} with{" "}
              {company.leadership.experienceLabel}. Each row beside this text
              sits on the drawing above.
            </p>
            <div className="mt-8">
              <Link href="/services/telecom-broadcast-engineering" className={btnPrimary}>
                Telecom &amp; broadcast scope
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <table className="w-full border-collapse text-left">
              <caption className="pb-4 text-left text-sm text-ink-muted">
                Scope by position on site, from tower top to studio link
              </caption>
              <thead>
                <tr className="border-y-2 border-ink text-sm">
                  <th scope="col" className="w-40 py-3 pr-4 font-medium">Position</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Work</th>
                  <th scope="col" className="hidden w-48 py-3 font-medium md:table-cell">Discipline</th>
                </tr>
              </thead>
              <tbody>
                {SCOPE_BY_POSITION.map((row) => (
                  <tr key={row.position} className="border-b border-hairline align-top">
                    <th scope="row" className="py-4 pr-4 font-mono text-sm font-medium">
                      {row.position}
                    </th>
                    <td className="py-4 pr-4 leading-relaxed">
                      {row.work}
                      <span className="mt-1 block text-sm text-ink-muted md:hidden">
                        {row.discipline}
                      </span>
                    </td>
                    <td className="hidden py-4 text-sm text-ink-muted md:table-cell">
                      {row.discipline}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
