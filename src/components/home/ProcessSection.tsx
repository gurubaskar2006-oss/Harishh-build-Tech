"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Compass,
  DraftingCompass,
  HardHat,
  KeyRound,
  PenTool,
} from "lucide-react";
import { processStages } from "@/config/content";

const STAGE_ICONS = [Compass, DraftingCompass, PenTool, HardHat, KeyRound];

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
            <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-bronze">
              OUR PROCESS
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-soft-white sm:text-5xl">
              Five Measured Stages From Sketch to Handover.
            </h2>
          </div>
          <p className="max-w-sm font-sans text-xs font-medium tracking-[0.12em] uppercase text-ivory/75">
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
          {processStages.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx] ?? Compass;
            return (
              <article
                key={stage.number}
                className="glass-dark-elevated group flex flex-col justify-between rounded-3xl p-7 transition-colors duration-300 hover:border-bronze/50 lg:min-h-[340px] lg:w-[390px] lg:p-8"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-bronze/40 bg-bronze/15 text-bronze transition-colors group-hover:bg-bronze group-hover:text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-[0.16em] text-bronze/85">
                      {stage.number}
                    </span>
                  </div>
                  <h3 className="font-display text-4xl tracking-tight text-soft-white">
                    {stage.title}
                  </h3>
                  <div className="mt-1.5 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-bronze">
                    {stage.subtitle}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-ivory/12 pt-4 font-sans text-[11px] font-medium tracking-[0.12em] uppercase text-ivory/70">
                  Output: {stage.deliverableNote}
                </div>
              </article>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
