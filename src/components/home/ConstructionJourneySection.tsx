"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { constructionJourneyStages } from "@/config/homepage";

export function ConstructionJourneySection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const stage = constructionJourneyStages[activeIndex];
  const progressPct = Math.round(
    ((activeIndex + 1) / constructionJourneyStages.length) * 100
  );

  return (
    <section
      id="construction-journey"
      className="border-b border-navy/10 bg-ivory py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-arch-blue">
              <span className="mr-2 font-mono text-bronze">03</span>
              Construction Journey
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              Foundation to Handover.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-blueprint/82 sm:text-base">
            Six disciplined construction milestones guiding every HBT build from
            working drawings through final handover.
          </p>
        </div>

        {/* Stage Selector Strip + Animated Progress Bar */}
        <div className="mt-10">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {constructionJourneyStages.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-2xl border px-3.5 py-3 text-left transition-all ${
                    active
                      ? "border-navy bg-navy text-soft-white shadow-[0_12px_28px_rgba(16,24,32,0.18)]"
                      : "border-navy/12 bg-soft-white/80 text-navy hover:border-bronze/60 hover:bg-white"
                  }`}
                >
                  <div
                    className={`font-mono text-[10px] font-semibold tracking-[0.14em] ${
                      active ? "text-bronze" : "text-arch-blue"
                    }`}
                  >
                    {item.number}
                  </div>
                  <div className="mt-1 font-sans text-xs font-semibold sm:text-sm">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-navy/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-navy via-arch-blue to-bronze"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: prefersReduced ? 0 : 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Large Active Photographic Stage Showcase */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.number}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-8 overflow-hidden rounded-3xl border border-navy/12 bg-soft-white p-4 shadow-[0_22px_55px_rgba(16,24,32,0.08)] lg:grid-cols-12 lg:p-6"
            >
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                  <Image
                    src={stage.image}
                    alt={stage.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                  {stage.isPlaceholder ? (
                    <span className="absolute left-3 top-3 rounded-full border border-bronze/40 bg-navy/85 px-3 py-1 font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-bronze backdrop-blur-sm">
                      Illustrative Preview
                    </span>
                  ) : (
                    <span className="absolute left-3 top-3 rounded-full bg-bronze px-3 py-1 font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-navy">
                      Approved HBT Photo
                    </span>
                  )}
                </div>
              </div>

              <div className="px-2 pb-2 lg:col-span-5 lg:px-4">
                <div className="font-mono text-xs font-semibold tracking-[0.16em] text-bronze">
                  STAGE {stage.number} / 06
                </div>
                <h3 className="mt-2 font-display text-4xl text-navy sm:text-5xl">
                  {stage.title}
                </h3>
                <div className="mt-1.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-arch-blue">
                  {stage.subtitle}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-blueprint/85 sm:text-base">
                  {stage.description}
                </p>
                <p className="mt-5 rounded-xl border border-navy/10 bg-ivory/75 px-3.5 py-2.5 text-xs text-blueprint/80">
                  {stage.statusNote}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
