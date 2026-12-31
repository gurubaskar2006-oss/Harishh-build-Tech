import { allMembershipLogos } from "@/config/memberships";
import { corporateClientsList } from "@/config/homepage";

export function MembershipsClientsSection() {
  return (
    <section
      id="memberships"
      className="border-b border-white/10 bg-[#11191D] py-20 text-soft-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-bronze">
            <span className="mr-2 font-mono text-ivory/70">08</span>
            Memberships &amp; Corporate Clients
          </div>
          <h2 className="mt-3 font-display text-3xl leading-[1.08] font-normal tracking-tight text-soft-white sm:text-4xl lg:text-5xl">
            Trusted Industry Affiliations &amp; Clients.
          </h2>
        </div>

        {/* Professional Memberships (verified approved logos only) */}
        <div className="mt-12">
          <div className="text-center font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-ivory/65">
            Professional Memberships
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {allMembershipLogos.map((org) => (
              <div
                key={org.id}
                className="flex h-28 flex-col items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-4 transition-colors hover:border-bronze/45 hover:bg-white/[0.08]"
              >
                {org.logo ? (
                  <img
                    src={org.logo}
                    alt={org.name}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-full max-w-[140px] object-contain"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px w-full bg-gradient-to-r from-transparent via-bronze/35 to-transparent" />

        {/* Corporate Clients (verified references from PDF) */}
        <div>
          <div className="text-center font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-bronze">
            Corporate Clients
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corporateClientsList.map((client) => (
              <div
                key={client.name}
                className="rounded-2xl border border-white/12 bg-navy/60 px-5 py-5 text-center transition-colors hover:border-bronze/45"
              >
                <div className="font-display text-2xl tracking-wide text-soft-white">
                  {client.name}
                </div>
                <div className="mt-1 font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-ivory/60">
                  {client.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
