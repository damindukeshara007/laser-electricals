import Link from "next/link";
import { company, telHref, whatsappHref } from "@/data/company";
import { btnOutline, btnPrimary } from "@/components/ui";

/** WhatsApp, call and quote actions. Server Component, plain links. */
export function CtaBar({ topic }: { topic: string }) {
  const primary = company.contact.phones[0];
  const message = `Hello LASER Electricals, I would like a site inspection and quote for ${topic}: `;
  return (
    <div className="border-y border-hairline">
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-4 py-5">
        <p className="font-heading text-lg font-semibold">Discuss this scope</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappHref(primary, message)}
            className={btnPrimary}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {primary.display}
          </a>
          <a href={telHref(primary)} className={btnOutline}>
            Call {primary.display}
          </a>
          <Link href="/contact" className={btnOutline}>
            Request site inspection and quote
          </Link>
        </div>
      </div>
    </div>
  );
}
