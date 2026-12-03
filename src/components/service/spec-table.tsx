import type { SpecTableContent } from "@/data/service-pages";

/** Technical specification table. Real <table> so LLMs and crawlers parse it. */
export function ServiceSpecTable({ spec }: { spec: SpecTableContent }) {
  return (
    <div
      className="overflow-x-auto"
      role="region"
      tabIndex={0}
      aria-label={`${spec.caption}. Scrolls sideways on narrow screens.`}
    >
      <table className="w-full min-w-[720px] border-collapse text-left">
        <caption className="sr-only">{spec.caption}</caption>
        <thead>
          <tr className="border-y-2 border-ink text-sm">
            {spec.columns.map((col) => (
              <th key={col} scope="col" className="py-3 pr-6 font-medium">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {spec.rows.map(([item, scope, ref]) => (
            <tr key={item} className="border-b border-hairline align-top">
              <th scope="row" className="w-[24%] py-4 pr-6 font-heading font-semibold">
                {item}
              </th>
              <td className="w-[44%] py-4 pr-6 text-sm leading-relaxed">{scope}</td>
              <td className="py-4 font-mono text-sm leading-relaxed">{ref}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
