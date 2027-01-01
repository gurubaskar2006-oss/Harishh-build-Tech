import {
  allMembershipLogos,
  type MembershipOrganisation,
} from "@/config/memberships";
import { corporateClientsList } from "@/config/homepage";
import styles from "./MembershipsClientsSection.module.css";

function MembershipSequence({
  items,
  isDuplicate = false,
}: {
  items: MembershipOrganisation[];
  isDuplicate?: boolean;
}) {
  const cycles = [0, 1, 2];

  return (
    <ul
      aria-hidden={isDuplicate ? true : undefined}
      className={isDuplicate ? styles.duplicate : styles.group}
    >
      {cycles.map((cycleIdx) =>
        items.map((org) => {
          if (!org.logo) return null;
          const isExtraCycle = !isDuplicate && cycleIdx > 0;
          return (
            <li
              key={`${isDuplicate ? "dup" : "pri"}-${cycleIdx}-${org.id}`}
              aria-hidden={isExtraCycle ? true : undefined}
              className={`${styles.membershipItem} ${isExtraCycle ? styles.extraCycle : ""}`}
            >
              <img
                src={org.logo}
                alt={isDuplicate || isExtraCycle ? "" : org.name}
                loading="lazy"
                decoding="async"
                className={styles.membershipLogo}
              />
            </li>
          );
        })
      )}
    </ul>
  );
}

function ClientSequence({ isDuplicate = false }: { isDuplicate?: boolean }) {
  const cycles = [0, 1, 2];

  return (
    <ul
      aria-hidden={isDuplicate ? true : undefined}
      className={isDuplicate ? styles.duplicate : styles.group}
    >
      {cycles.map((cycleIdx) =>
        corporateClientsList.map((client) => {
          const isExtraCycle = !isDuplicate && cycleIdx > 0;
          return (
            <li
              key={`${isDuplicate ? "dup" : "pri"}-${cycleIdx}-${client.name}`}
              aria-hidden={isExtraCycle ? true : undefined}
              className={`${styles.clientCard} ${isExtraCycle ? styles.extraCycle : ""}`}
            >
              <div className={styles.clientLogoPlate}>
                <img
                  src={client.logo}
                  alt={isDuplicate || isExtraCycle ? "" : client.fullName}
                  loading="lazy"
                  decoding="async"
                  className={`${styles.clientLogo} ${
                    client.name === "Ramraj Cottons"
                      ? styles.clientLogoColor
                      : styles.clientLogoInvert
                  }`}
                />
              </div>
              <div className="text-center">
                <div className="font-sans text-xs font-semibold tracking-[0.06em] text-soft-white">
                  {client.fullName}
                </div>
                <div className="font-sans text-[10px] font-medium tracking-[0.12em] uppercase text-bronze/85">
                  {client.location}
                </div>
              </div>
            </li>
          );
        })
      )}
    </ul>
  );
}

export function MembershipsClientsSection() {
  return (
    <section
      id="memberships"
      className="overflow-hidden border-b border-white/10 bg-[#11191D] py-20 text-soft-white lg:py-24"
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

        {/* Row 1 Label: Professional Memberships */}
        <div className="mt-12 text-center font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-ivory/75">
          Professional Memberships
        </div>
      </div>

      {/* ONE visible Professional Memberships row — continuous LEFT TO RIGHT */}
      <div className="relative mt-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-28"
          style={{
            background: "linear-gradient(to right, #11191D 0%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-28"
          style={{
            background: "linear-gradient(to left, #11191D 0%, transparent 100%)",
          }}
        />

        <div
          className={styles.marqueeContainer}
          aria-label="Professional memberships moving left to right"
        >
          <div className={`${styles.track} ${styles.trackLtr}`}>
            <MembershipSequence items={allMembershipLogos} />
            <MembershipSequence items={allMembershipLogos} isDuplicate />
          </div>
        </div>
      </div>

      {/* Subtle Premium Divider */}
      <div className="my-12 px-5 sm:px-8 lg:px-12" aria-hidden="true">
        <div className={styles.divider} />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Row 2 Label: Corporate Clients */}
        <div className="text-center font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-bronze">
          Corporate Clients
        </div>
      </div>

      {/* ONE visible Corporate Clients row — continuous RIGHT TO LEFT */}
      <div className="relative mt-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-28"
          style={{
            background: "linear-gradient(to right, #11191D 0%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-28"
          style={{
            background: "linear-gradient(to left, #11191D 0%, transparent 100%)",
          }}
        />

        <div
          className={styles.marqueeContainer}
          aria-label="Corporate clients moving right to left"
        >
          <div className={`${styles.track} ${styles.trackRtl}`}>
            <ClientSequence />
            <ClientSequence isDuplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
