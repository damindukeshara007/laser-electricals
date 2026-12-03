import { broadcastClients } from "@/data/company";

/** Verified broadcast clients, set as plain wordmarks (no logos, no claims). */
export function TrustStrip() {
  return (
    <section aria-labelledby="clients-heading" className="border-b border-hairline">
      <div className="wrap grid items-center gap-6 py-8 lg:grid-cols-12 lg:py-10">
        <h2
          id="clients-heading"
          className="font-sans text-sm font-normal tracking-normal text-ink-muted lg:col-span-3"
        >
          Broadcast clients in Sri Lanka
        </h2>
        <ul className="grid grid-cols-2 gap-y-6 lg:col-span-9 lg:grid-cols-4">
          {broadcastClients.map((client) => (
            <li key={client.name} className="border-l border-hairline pl-5">
              <p className="font-heading text-2xl font-semibold leading-none sm:text-3xl">
                {client.name}
              </p>
              <p className="mt-2 text-sm text-ink-muted">{client.sector}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
