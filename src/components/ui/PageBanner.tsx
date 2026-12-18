interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="bg-blueprint-grid border-b border-ivory/10 bg-navy pt-32 pb-16 text-ivory lg:pt-40 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-bronze" aria-hidden="true" />
            <span className="font-sans font-semibold text-[11px] tracking-[0.2em] uppercase text-bronze">
              {eyebrow}
            </span>
          </div>
          <h1 className="mt-4 font-display text-4xl leading-[1.04] font-normal tracking-tight text-ivory sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
