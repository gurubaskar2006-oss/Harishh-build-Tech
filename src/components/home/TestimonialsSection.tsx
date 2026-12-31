import { MessageSquareQuote } from "lucide-react";
import { approvedTestimonials } from "@/config/homepage";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-b border-navy/10 bg-ivory py-20 text-navy lg:py-24"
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
        </div>

        {approvedTestimonials.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {approvedTestimonials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-navy/12 bg-soft-white p-7 shadow-sm"
              >
                <p className="font-display text-xl leading-relaxed text-navy">
                  &ldquo;{item.feedback}&rdquo;
                </p>
                <div className="mt-5 border-t border-navy/10 pt-4">
                  <div className="font-sans text-sm font-semibold text-navy">
                    {item.customerName}
                  </div>
                  <div className="font-sans text-xs text-arch-blue">
                    {item.projectRef}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-dashed border-navy/20 bg-soft-white/90 px-6 py-12 text-center shadow-[0_14px_34px_rgba(16,24,32,0.05)] sm:px-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-bronze/35 bg-bronze/15 text-bronze">
              <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-2xl text-navy sm:text-3xl">
              Verified Customer Review Cards — Pending Client Approval
            </h3>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-blueprint/80">
              Genuine customer feedback, consented handover photographs, and
              approved review videos will be published here once supplied by
              HARISHH BUILD TECH. No fabricated reviews or ratings are displayed.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
