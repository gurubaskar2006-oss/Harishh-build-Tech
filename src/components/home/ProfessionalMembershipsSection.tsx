import {
  membershipsContent,
  membershipTrackOne,
  membershipTrackTwo,
  type MembershipOrganisation,
} from "@/config/memberships";
import styles from "./ProfessionalMembershipsSection.module.css";

function LogoSequence({
  items,
  isDuplicate = false,
}: {
  items: MembershipOrganisation[];
  isDuplicate?: boolean;
}) {
  // Repeat horizontally 4 times within each group so even a 2-logo group
  // spans >1920px viewports cleanly without gaps.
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

export function ProfessionalMembershipsSection() {
  return (
    <section
      id="memberships"
      className="border-b border-white/10 py-24 text-soft-white lg:py-32"
      style={{ backgroundColor: "#11191D" }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase"
            style={{ color: "#C7A477" }}
          >
            {membershipsContent.eyebrow}
          </div>
          <h2 className="mt-3 font-display text-3xl leading-[1.08] font-normal tracking-tight text-soft-white sm:text-4xl lg:text-5xl">
            {membershipsContent.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ivory/75 sm:text-base">
            {membershipsContent.subtitle}
          </p>
        </div>
      </div>

      <div className="relative mt-14 sm:mt-16">
        {/* Subtle edge fade masks into #11191D */}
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
            label="Track 01 — Business and engineering associations"
          />
          <div className="px-5 sm:px-8 lg:px-12" aria-hidden="true">
            <div className={styles.divider} />
          </div>
          <MarqueeTrack
            items={membershipTrackTwo}
            direction="rtl"
            label="Track 02 — Business networking and international service clubs"
          />
        </div>
      </div>
    </section>
  );
}
