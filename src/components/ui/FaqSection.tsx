import { ChevronDown } from "lucide-react";
import { buildFaqJsonLd, type FaqItem } from "@/lib/seo/structuredData";

interface FaqSectionProps {
  heading?: string;
  eyebrow?: string;
  items: FaqItem[];
  theme?: "light" | "dark";
}

export function FaqSection({
  heading = "Frequently Asked Questions",
  eyebrow = "Engineering Guidance",
  items,
  theme = "light",
}: FaqSectionProps) {
  const isDark = theme === "dark";
  const jsonLd = buildFaqJsonLd(items);

  return (
    <section
      aria-label={heading}
      className={`border-t px-5 py-16 sm:px-8 sm:py-20 lg:px-12 ${
        isDark
          ? "border-white/10 bg-navy text-soft-white"
          : "border-navy/10 bg-ivory text-navy"
      }`}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bronze">
            {eyebrow}
          </div>
          <h2 className="mt-2 font-display text-3xl font-normal tracking-tight sm:text-4xl">
            {heading}
          </h2>
        </div>

        <div
          className={`divide-y rounded-2xl border ${
            isDark
              ? "divide-white/10 border-white/12 bg-white/[0.03]"
              : "divide-navy/10 border-navy/10 bg-soft-white"
          }`}
        >
          {items.map((item) => (
            <details key={item.question} className="group px-5 py-4 sm:px-6 sm:py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-sm font-semibold sm:text-base [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-bronze transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  isDark ? "text-ivory/80" : "text-blueprint"
                }`}
              >
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
