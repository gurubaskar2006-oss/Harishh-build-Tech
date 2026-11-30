"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ScrollSequenceCanvas } from "@/components/ui/ScrollSequenceCanvas";
import { Button } from "@/components/ui/Button";
import { interiorShowcaseContent } from "@/config/content";
import { SEQUENCES } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function InteriorWorksSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const pinEl = pinRef.current;
    if (!pinEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = ScrollTrigger.create({
        trigger: pinEl,
        start: "top top",
        end: () => (window.innerWidth >= 1024 ? "+=140%" : "+=85%"),
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });

      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  const currentStage =
    [...SEQUENCES.interior.stages]
      .reverse()
      .find((s) => progress >= s.threshold) ?? SEQUENCES.interior.stages[0];

  return (
    <section id="interiors" className="relative w-full">
      <div
        ref={pinRef}
        className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-24"
      >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Floating Glass Editorial Panel */}
          <div className="glass-light relative z-20 rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-arch-blue">
                {interiorShowcaseContent.label}
              </span>
              <span className="rounded-full border border-navy/12 bg-soft-white/80 px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-bronze">
                Scroll Sequence
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl leading-[1.06] font-normal tracking-tight text-navy sm:text-4xl lg:text-5xl">
              {interiorShowcaseContent.heading}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-blueprint/90 sm:text-base">
              {interiorShowcaseContent.description}
            </p>

            <div className="mt-6 border-t border-navy/10 pt-5">
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-bronze">
                Interior Capabilities
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 text-xs text-navy/90 sm:grid-cols-2 sm:text-sm">
                {interiorShowcaseContent.capabilities.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-bronze"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <Button
                href={interiorShowcaseContent.cta.href}
                variant="primary-light"
                size="md"
              >
                <span>{interiorShowcaseContent.cta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right Scroll-Controlled Canvas Sequence (Floor Plan -> Living Space) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-navy/12 bg-navy p-2 shadow-[0_28px_70px_rgba(16,24,32,0.16)] sm:p-3">
              <div className="aspect-video w-full overflow-hidden rounded-2xl">
                <ScrollSequenceCanvas
                  sequence={SEQUENCES.interior}
                  progress={progress}
                  fit="contain"
                  className="h-full w-full"
                />
              </div>

              {/* Floating Glass Phase Pill */}
              <div className="glass-dark-elevated absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between gap-4 rounded-xl px-4 py-2.5 sm:bottom-6 sm:left-6 sm:right-auto sm:min-w-[280px]">
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-soft-white">
                  {currentStage.label}
                </span>
                <span className="font-mono text-[10px] text-bronze tabular-nums">
                  {Math.round(progress * 100)}%
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] tracking-[0.15em] uppercase text-blueprint/75">
              <span>Illustrative Interior Visualization</span>
              <span>Walnut &bull; Limestone &bull; Sculptural Stair &bull; Daylight</span>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
