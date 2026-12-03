import Link from "next/link";

/** Breadcrumb, h1 and lead for non-service pages. */
export function PageHeader({
  crumb,
  title,
  lead,
}: {
  crumb: string;
  title: string;
  lead: string;
}) {
  return (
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
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <h1
          id="page-heading"
          className="mt-8 max-w-[22ch] text-[clamp(2.1rem,4.6vw,4rem)] font-semibold leading-[1.04]"
        >
          {title}
        </h1>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-muted">{lead}</p>
      </div>
    </section>
  );
}
