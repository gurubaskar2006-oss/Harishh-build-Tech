"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeftRight, ArrowUpRight } from "lucide-react";
import { waterproofingComparisonCases } from "@/config/homepage";
import { Button } from "@/components/ui/Button";

export function WaterproofingBeforeAfterSection() {
  const [selectedId, setSelectedId] = useState(
    waterproofingComparisonCases[0].id
  );
  const [sliderPos, setSliderPos] = useState(50);

  const activeCase =
    waterproofingComparisonCases.find((c) => c.id === selectedId) ??
    waterproofingComparisonCases[0];

  return (
    <section
      id="waterproofing"
      className="bg-blueprint-grid border-b border-ivory/10 bg-blueprint py-20 text-ivory lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/14 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-bronze">
              <span className="mr-2 font-mono text-ivory/75">05</span>
              Specialist Waterproofing
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-soft-white sm:text-5xl">
              Before &amp; After Proof From the Field.
            </h2>
          </div>
          <Button href="/services/waterproofing" variant="bronze" size="sm">
            <span>Full Waterproofing Division</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        {/* 6 Required Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {waterproofingComparisonCases.map((item) => {
            const active = item.id === activeCase.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setSliderPos(50);
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 font-sans text-xs font-semibold tracking-[0.05em] transition-colors ${
                  active
                    ? "border-bronze bg-bronze text-navy"
                    : "border-white/15 bg-navy/50 text-ivory/85 hover:border-bronze/60 hover:text-soft-white"
                }`}
              >
                {item.category}
              </button>
            );
          })}
        </div>

        {/* Comparison Showcase */}
        <div className="mt-10 grid items-center gap-8 rounded-3xl border border-white/14 bg-navy/70 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.32)] lg:grid-cols-12 lg:p-6">
          {/* Interactive Draggable Before/After Slider (or Honest Single-Photo View) */}
          <div className="lg:col-span-7">
            {activeCase.isVerifiedPair && activeCase.beforeImage ? (
              <div className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl bg-navy">
                {/* AFTER base layer */}
                <Image
                  src={activeCase.afterImage}
                  alt={`After treatment: ${activeCase.afterAlt}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />

                {/* BEFORE clipped overlay */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <Image
                    src={activeCase.beforeImage}
                    alt={`Before treatment: ${activeCase.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>

                {/* Vertical divider & handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-soft-white shadow-[0_0_16px_rgba(0,0,0,0.6)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-soft-white bg-bronze text-navy shadow-lg">
                    <ArrowLeftRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Accessible Range Control for Mouse / Touch / Keyboard */}
                <label htmlFor="wp-compare-slider" className="sr-only">
                  Compare before and after treatment for {activeCase.title}
                </label>
                <input
                  id="wp-compare-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />

                {/* Before / After Badges */}
                <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-red-900/90 px-3 py-1 font-sans text-[10px] font-bold tracking-[0.14em] uppercase text-soft-white">
                  Before
                </span>
                <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-emerald-800/90 px-3 py-1 font-sans text-[10px] font-bold tracking-[0.14em] uppercase text-soft-white">
                  After
                </span>
              </div>
            ) : (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                <Image
                  src={activeCase.afterImage}
                  alt={activeCase.afterAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full border border-bronze/45 bg-navy/88 px-3 py-1 font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-bronze backdrop-blur-sm">
                  Before/After Pair Pending Client Photo
                </span>
              </div>
            )}
          </div>

          {/* Case Study Details */}
          <div className="px-2 pb-2 lg:col-span-5 lg:px-4">
            <div className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-bronze">
              {activeCase.category}
            </div>
            <h3 className="mt-2 font-display text-3xl leading-snug text-soft-white">
              {activeCase.title}
            </h3>
            <div className="mt-1 font-sans text-xs text-ivory/65">
              {activeCase.location}
            </div>

            <dl className="mt-5 space-y-3.5 border-t border-white/12 pt-5 text-sm">
              <div>
                <dt className="font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-bronze">
                  Problem
                </dt>
                <dd className="mt-1 text-ivory/85">{activeCase.problem}</dd>
              </div>
              <div>
                <dt className="font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-bronze">
                  Treatment Performed
                </dt>
                <dd className="mt-1 text-ivory/85">{activeCase.treatment}</dd>
              </div>
              <div>
                <dt className="font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-bronze">
                  Documented Result
                </dt>
                <dd className="mt-1 text-ivory/85">{activeCase.result}</dd>
              </div>
            </dl>

            <div className="mt-6">
              <Button href="/#contact" variant="bronze" size="sm">
                <span>Book Waterproofing Inspection</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
