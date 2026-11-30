import { whyChooseUsContent } from "@/config/content";

export function WhyChooseUsSection() {
  return (
    <section
      id="approach"
      className="border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-arch-blue">
            {whyChooseUsContent.label}
          </div>
          <h2 className="mt-4 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
            {whyChooseUsContent.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-blueprint/85">
            {whyChooseUsContent.subtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-navy/12 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsContent.reasons.map((reason, index) => (
            <div key={reason.title} className="space-y-3">
              <div className="font-mono text-xs tracking-[0.18em] text-bronze">
                0{index + 1}
              </div>
              <h3 className="font-display text-2xl text-navy">{reason.title}</h3>
              <p className="text-sm leading-relaxed text-blueprint/80">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
