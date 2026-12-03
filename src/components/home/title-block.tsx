import { company } from "@/data/company";

/**
 * Drawing title block, as on an engineering sheet. States what the drawing is,
 * that it is illustrative, and who issued it. Server Component.
 */
export function TitleBlock({ subject }: { subject: string }) {
  const cells = [
    { label: "Subject", value: subject },
    { label: "Basis", value: "Illustrative, not to scale" },
    { label: "Issued by", value: company.legalName },
    { label: "Gov. Reg. No.", value: company.governmentRegistrationNo, mono: true },
  ];
  return (
    <dl className="grid border-t border-hairline bg-canvas sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.6fr_0.8fr]">
      {cells.map((cell) => (
        <div
          key={cell.label}
          className="border-b border-hairline px-4 py-3 sm:border-r sm:last:border-r-0 lg:border-b-0"
        >
          <dt className="text-xs text-ink-muted">{cell.label}</dt>
          <dd className={`mt-0.5 text-sm ${cell.mono ? "font-mono" : ""}`}>{cell.value}</dd>
        </div>
      ))}
    </dl>
  );
}
