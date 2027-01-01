import { MessageSquareQuote } from "lucide-react";
import { approvedTestimonials } from "@/config/homepage";
import styles from "./MembershipsClientsSection.module.css";

interface PreviewSlot {
  id: string;
  label: string;
  text: string;
  refLabel: string;
}

const PREVIEW_SLOTS: PreviewSlot[] = [
  {
    id: "preview-01",
    label: "Residential Handover",
    text: "Verified homeowner feedback and approved handover photograph awaiting client submission.",
    refLabel: "Pending Client Approval",
  },
  {
    id: "preview-02",
    label: "Commercial / Institutional",
    text: "Genuine institutional project review with customer consent awaiting final approval.",
    refLabel: "Pending Client Approval",
  },
  {
    id: "preview-03",
    label: "Specialist Waterproofing",
    text: "Documented waterproofing client feedback and site completion reference pending approval.",
    refLabel: "Pending Client Approval",
  },
  {
    id: "preview-04",
    label: "Interior Design & Joinery",
    text: "Verified interior design client review and consented handover photo pending approval.",
    refLabel: "Pending Client Approval",
  },
];

function TestimonialTrackGroup({ isDuplicate = false }: { isDuplicate?: boolean }) {
  const hasReal = approvedTestimonials.length > 0;

  return (
    <ul
      aria-hidden={isDuplicate ? true : undefined}
      className={isDuplicate ? styles.duplicate : styles.group}
    >
      {hasReal
        ? approvedTestimonials.map((item) => (
            <li
              key={`${isDuplicate ? "dup" : "pri"}-${item.id}`}
              className="w-[300px] shrink-0 sm:w-[360px]"
            >
              <article className="flex h-full min-h-[210px] flex-col justify-between rounded-3xl border border-navy/12 bg-soft-white/95 p-6 shadow-[0_14px_34px_rgba(16,24,32,0.06)] backdrop-blur-md">
                <div>
                  <MessageSquareQuote
                    className="h-6 w-6 text-bronze"
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-display text-xl leading-relaxed text-navy">
                    &ldquo;{item.feedback}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-navy/10 pt-3.5">
                  <div className="font-sans text-sm font-semibold text-navy">
                    {item.customerName}
                  </div>
                  <div className="font-sans text-xs text-arch-blue">
                    {item.projectRef}
                  </div>
                </div>
              </article>
            </li>
          ))
        : PREVIEW_SLOTS.map((slot) => (
            <li
              key={`${isDuplicate ? "dup" : "pri"}-${slot.id}`}
              className="w-[300px] shrink-0 sm:w-[360px]"
            >
              <article
                tabIndex={isDuplicate ? -1 : 0}
                className="flex h-full min-h-[210px] flex-col justify-between rounded-3xl border border-dashed border-navy/20 bg-soft-white/85 p-6 shadow-[0_14px_34px_rgba(16,24,32,0.05)] backdrop-blur-md transition-colors hover:border-bronze/60 focus-visible:outline-bronze"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <MessageSquareQuote
                      className="h-5 w-5 text-bronze"
                      aria-hidden="true"
                    />
                    <span className="rounded-full border border-bronze/35 bg-bronze/12 px-2.5 py-0.5 font-sans text-[9px] font-semibold tracking-[0.14em] uppercase text-navy">
                      Preview Slot
                    </span>
                  </div>
                  <p className="mt-3 font-display text-lg leading-relaxed text-navy/85">
                    {slot.text}
                  </p>
                </div>
                <div className="mt-5 border-t border-navy/10 pt-3">
                  <div className="font-sans text-xs font-semibold text-navy">
                    {slot.label}
                  </div>
                  <div className="font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-arch-blue">
                    {slot.refLabel}
                  </div>
                </div>
              </article>
            </li>
          ))}
    </ul>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="overflow-hidden border-b border-navy/10 bg-ivory py-20 text-navy lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-arch-blue">
            <span className="mr-2 font-mono text-bronze">09</span>
            Customer Testimonials
          </div>
          <h2 className="mt-3 font-display text-3xl leading-[1.08] font-normal tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Verified Client Feedback &amp; Handovers.
          </h2>
          {approvedTestimonials.length === 0 ? (
            <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-blueprint/75 sm:text-sm">
              Preview layout only — no fabricated reviews or ratings are published.
              Approved customer feedback will populate these cards prior to launch.
            </p>
          ) : null}
        </div>
      </div>

      {/* Slow Continuous LEFT TO RIGHT Testimonial Showcase */}
      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24"
          style={{
            background: "linear-gradient(to right, #E8E5DE 0%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24"
          style={{
            background: "linear-gradient(to left, #E8E5DE 0%, transparent 100%)",
          }}
        />

        <div
          className={styles.marqueeContainer}
          aria-label="Customer testimonials scrolling left to right"
        >
          <div className={`${styles.track} ${styles.trackSlowLtr}`}>
            <TestimonialTrackGroup />
            <TestimonialTrackGroup isDuplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
