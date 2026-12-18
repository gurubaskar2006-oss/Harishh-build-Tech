import { clientReferences } from "@/config/content";

export function ClientReferencesSection() {
  return (
    <section
      id="clients"
      className="border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-sans font-semibold text-[11px] tracking-[0.2em] uppercase text-arch-blue">
              CLIENT &amp; PROJECT REFERENCES
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              Organizations &amp; Institutions Served
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-blueprint/80">
            Selected industrial, healthcare, educational, textile, and public
            institutions referenced in our civil and waterproofing profiles.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clientReferences.map((client) => (
            <div
              key={client.name}
              className="glass-ivory flex flex-col justify-between rounded-2xl p-5"
            >
              <div className="font-display text-2xl text-navy">{client.name}</div>
              <div className="mt-3 flex items-center justify-between border-t border-navy/10 pt-3 font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-blueprint/75">
                <span>{client.location ?? "Tamil Nadu"}</span>
                <span className="text-bronze">{client.sector}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
