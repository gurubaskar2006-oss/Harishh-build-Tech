"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processStages } from "@/config/content";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pinEl = pinRef.current;
    const track = trackRef.current;
    if (!pinEl || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 96);

        if (getScrollDistance() <= 0) return;

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            pin: true,
            scrub: 0.8,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.kill();
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section id="process" className="relative w-full">
      <div
        ref={pinRef}
        className="bg-blueprint-grid relative overflow-hidden border-b border-ivory/10 bg-blueprint py-20 text-ivory lg:py-24"
      >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-ivory/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bronze">
              06 / OUR PROCESS
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-soft-white sm:text-5xl">
              Five Measured Stages From Sketch to Handover.
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[11px] tracking-[0.14em] uppercase text-ivory/70">
            Structured communication at every architectural milestone
          </p>
        </div>
      </div>

      {/* Horizontal Track on Desktop (Pinned via GSAP), Vertical Stack on Mobile/Tablet */}
      <div className="mt-12 px-5 sm:px-8 lg:px-12">
        <div
          ref={trackRef}
          className="flex flex-col gap-6 lg:w-max lg:flex-row lg:gap-8"
        >
          {processStages.map((stage, index) => (
            <article
              key={stage.number}
              className="glass-dark-elevated flex flex-col justify-between rounded-3xl p-7 lg:min-h-[340px] lg:w-[390px] lg:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-ivory/12 pb-4">
                  <span className="font-mono text-xs tracking-[0.2em] text-bronze">
                    STAGE {stage.number}
                  </span>
                  <span className="rounded-full border border-ivory/15 bg-navy/60 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-ivory/80">
                    0{index + 1} / 05
                  </span>
                </div>

                <h3 className="mt-6 font-display text-4xl tracking-tight text-soft-white">
                  {stage.title}
                </h3>
                <div className="mt-1 font-mono text-[11px] tracking-[0.14em] uppercase text-arch-blue">
                  {stage.subtitle}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                  {stage.description}
                </p>
              </div>

              <div className="mt-8 border-t border-ivory/12 pt-4 font-mono text-[10px] tracking-[0.16em] uppercase text-ivory/65">
                Output: {stage.deliverableNote}
              </div>
            </article>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
