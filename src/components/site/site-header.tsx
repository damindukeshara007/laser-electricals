import Link from "next/link";
import { company, type RoutePath } from "@/data/company";
import { LaserWordmark } from "./laser-wordmark";

const NAV: readonly { href: RoutePath; label: string }[] = [
  { href: "/services/telecom-broadcast-engineering", label: "Telecom & Broadcast" },
  { href: "/services/electrical-contractors-galle", label: "Electrical" },
  { href: "/services/lightning-protection-earthing", label: "Lightning & Earthing" },
  { href: "/services/cctv-plumbing-maintenance", label: "CCTV & Maintenance" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

const linkClass =
  "py-1 text-sm font-medium text-ink/90 transition-colors hover:text-voltage-bright";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 max-w-full overflow-x-clip border-b border-hairline bg-[#061224]/95 backdrop-blur-md">
      <div className="wrap flex w-full min-w-0 items-center justify-between gap-2 py-2.5 sm:gap-6 sm:py-3.5">
        <Link
          href="/"
          className="flex min-w-0 shrink items-center gap-2 sm:gap-3"
          aria-label={`${company.legalName}, home`}
        >
          <img
            src="/laser-mark-2.png"
            alt={`${company.shortName} mark`}
            className="h-7 w-7 shrink-0 object-contain sm:h-10 sm:w-10"
          />
          <span className="flex min-w-0 flex-col leading-none">
            <LaserWordmark className="h-4 w-auto sm:h-6" />
            <span className="mt-0.5 truncate text-[9px] font-medium tracking-tight text-ink-muted sm:mt-1 sm:text-[11px] sm:tracking-wide">
              Electricals &amp; Engineering Service
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-[4px] bg-[#1aa3d8] px-2.5 py-1.5 text-[11px] font-semibold text-[#04101f] shadow-sm transition-colors hover:bg-[#38bdf8] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Request quote
          </Link>

          {/* Mobile menu: native <details>, no client JavaScript. */}
          <details className="group relative xl:hidden">
            <summary className="flex h-8 cursor-pointer list-none items-center whitespace-nowrap rounded-[4px] border border-hairline bg-surface px-2.5 text-xs font-medium text-ink sm:h-10 sm:px-4 sm:text-sm [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              aria-label="Primary mobile"
              className="fixed inset-x-3 top-[6.25rem] z-50 flex max-w-[calc(100vw-1.5rem)] flex-col rounded-md border border-hairline bg-surface p-2 shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-64"
            >
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-hairline px-3 py-3 text-sm font-medium text-ink hover:text-voltage-bright last:border-b-0"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="px-3 py-3 text-sm font-medium text-voltage-bright"
              >
                Contact
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}