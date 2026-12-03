import Link from "next/link";
import { company, whatsappHref } from "@/data/company";
import { BroadcastTowerSchematic } from "@/components/schematics/broadcast-tower-schematic";
import { TitleBlock } from "./title-block";

const WHATSAPP_MESSAGE =
  "Hello LASER Electricals, I would like to discuss a site: ";

export function Hero() {
  const primary = company.contact.phones[0];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-hairline bg-blueprint"
    >
      {/* Large ghosted lightning + signal mark on the right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-6 hidden h-[520px] w-[520px] opacity-[0.22] mix-blend-screen lg:block"
      >
        <img
          src="/laser-mark.png"
          alt=""
          className="h-full w-full object-contain"
        />
      </div>

      <div className="relative z-10 wrap pb-14 pt-14 sm:pt-20 lg:pb-20 lg:pt-24">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline + description + action buttons */}
          <div className="lg:col-span-7 xl:col-span-8">
            <h1
              id="hero-heading"
              className="max-w-[15ch] text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.02em] text-white"
            >
              Telecommunication and broadcast engineering for Sri Lanka&rsquo;s
              television broadcasters.
            </h1>
            <p className="mt-7 max-w-[56ch] text-[1.05rem] leading-[1.65] text-ink-muted">
              Tower rigging, RF feeders, transmitter power and earthing, with
              electrical wiring, lightning protection, CCTV, plumbing and
              maintenance under the same registration. Led on site by an NVQ
              Certified Master Electrician with 25+ years of field experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={whatsappHref(primary, WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-[4px] bg-[#1aa3d8] px-5 py-3 text-sm font-semibold text-[#04101f] shadow-sm transition-colors hover:bg-[#38bdf8]"
              >
                WhatsApp {primary.display}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[4px] border border-sky-300/35 bg-[#0a1d36]/75 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8]"
              >
                Request site inspection
              </Link>
            </div>
          </div>

          {/* Right-bottom glass datasheet card */}
          <dl className="self-end rounded-lg border border-sky-300/20 bg-[#0b1f3a]/70 px-6 py-2 shadow-[0_20px_50px_rgba(2,8,20,0.55)] backdrop-blur-md lg:col-span-5 xl:col-span-4">
            {[
              { k: "Gov. Reg. No.", v: company.governmentRegistrationNo, mono: true },
              { k: "Principal", v: company.leadership.title },
              { k: "Field experience", v: "25+ years" },
            ].map((row, idx, arr) => (
              <div
                key={row.k}
                className={`grid grid-cols-[8.5rem_1fr] items-baseline gap-4 py-3.5 ${
                  idx !== arr.length - 1 ? "border-b border-sky-300/15" : ""
                }`}
              >
                <dt className="text-sm text-ink-muted">{row.k}</dt>
                <dd
                  className={
                    row.mono
                      ? "font-mono text-sm font-medium text-white"
                      : "text-sm font-medium text-white"
                  }
                >
                  {row.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Live schematic reveal below hero */}
        <figure className="mt-16 border border-hairline bg-surface/60">
          <div
            role="region"
            aria-label="Broadcast transmission and tower power schematic. Scrolls sideways on narrow screens."
            tabIndex={0}
            className="bg-blueprint overflow-x-auto"
          >
            <BroadcastTowerSchematic className="block h-auto w-full min-w-[880px]" />
          </div>
          <figcaption>
            <TitleBlock subject="Broadcast transmission and tower power" />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}