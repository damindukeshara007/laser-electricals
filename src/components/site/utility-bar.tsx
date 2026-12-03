import { company, mailtoHref, telHref } from "@/data/company";

/** Top strip: government registration number and tap-to-call numbers. */
export function UtilityBar() {
  return (
    <div className="border-b border-hairline bg-[#040d1a] text-ink">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-2 text-sm">
        <p className="font-mono">
          Gov. Reg. No.{" "}
          <span className="font-medium text-voltage-bright">
            {company.governmentRegistrationNo}
          </span>
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono">
          {company.contact.phones.map((phone) => (
            <li key={phone.e164}>
              <a
                href={telHref(phone)}
                className="underline decoration-ink/30 underline-offset-4 transition-colors hover:text-voltage-bright hover:decoration-voltage-bright"
              >
                {phone.display}
              </a>
            </li>
          ))}
          <li className="hidden sm:block">
            <a
              href={mailtoHref}
              className="underline decoration-ink/30 underline-offset-4 transition-colors hover:text-voltage-bright hover:decoration-voltage-bright"
            >
              {company.contact.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}