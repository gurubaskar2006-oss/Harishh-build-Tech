import {
  membershipTrackOne,
  membershipTrackTwo,
  type MembershipOrganisation,
} from "@/config/memberships";
import { corporateClientsList } from "@/config/homepage";
import styles from "./ProfessionalMembershipsSection.module.css";

function LogoSequence({
  items,
  isDuplicate = false,
}: {
  items: MembershipOrganisation[];
  isDuplicate?: boolean;
}) {
  const cycles = [0, 1, 2, 3];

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
              className={`${styles.item} ${isExtraCycle ? styles.extraCycle : ""}`}
            >
              <img
                src={org.logo}
                alt={isDuplicate || isExtraCycle ? "" : org.name}
                loading="lazy"
                decoding="async"
                className={styles.logo}
              />
            </li>
          );
        })
      )}
    </ul>
  );
}

function MarqueeTrack({
  items,
  direction,
  label,
}: {
  items: MembershipOrganisation[];
  direction: "ltr" | "rtl";
  label: string;
}) {
  const verifiedItems = items.filter((org) => Boolean(org.logo));
  if (verifiedItems.length === 0) return null;

  const trackDirectionClass =
    direction === "ltr" ? styles.trackLtr : styles.trackRtl;

  return (
    <div className={styles.viewport} aria-label={label}>
      <div className={`${styles.track} ${trackDirectionClass}`}>
        <LogoSequence items={verifiedItems} />
        <LogoSequence items={verifiedItems} isDuplicate />
      </div>
    </div>
  );
}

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

        <div className="mt-10 text-center font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-ivory/65">
          Professional Memberships
        </div>
      </div>

      {/* Restored Original Dual-Row Sliding Marquee (LTR Top + RTL Bottom, all 5 verified logos) */}
      <div className="relative mt-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-32"
          style={{
            background: "linear-gradient(to right, #11191D 0%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-32"
          style={{
            background: "linear-gradient(to left, #11191D 0%, transparent 100%)",
          }}
        />

        <div className={styles.marqueeContainer}>
          <MarqueeTrack
            items={membershipTrackOne}
            direction="ltr"
            label="Track 01 — Professional memberships moving left to right"
          />
          <div className="px-5 sm:px-8 lg:px-12" aria-hidden="true">
            <div className={styles.divider} />
          </div>
          <MarqueeTrack
            items={membershipTrackTwo}
            direction="rtl"
            label="Track 02 — Professional memberships moving right to left"
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="my-12 h-px w-full bg-gradient-to-r from-transparent via-bronze/35 to-transparent" />

        {/* Corporate Clients (official logo files pending client approval; clean verified wordmarks retained) */}
        <div>
          <div className="text-center font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-bronze">
            Corporate Clients
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corporateClientsList.map((client) => (
              <div
                key={client.name}
                className="flex flex-col items-center justify-center rounded-2xl border border-white/12 bg-navy/60 px-5 py-6 text-center transition-colors hover:border-bronze/45"
              >
                <div className="font-display text-2xl tracking-wide text-soft-white">
                  {client.name}
                </div>
                <div className="mt-1 font-sans text-[10px] font-medium tracking-[0.08em] text-ivory/70">
                  {client.fullName}
                </div>
                <div className="mt-1 font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-bronze/85">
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
