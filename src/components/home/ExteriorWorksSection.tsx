"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ScrollSequenceCanvas } from "@/components/ui/ScrollSequenceCanvas";
import { Button } from "@/components/ui/Button";
import { exteriorShowcaseContent } from "@/config/content";
import { SEQUENCES } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function ExteriorWorksSection() {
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
    [...SEQUENCES.exterior.stages]
      .reverse()
      .find((s) => progress >= s.threshold) ?? SEQUENCES.exterior.stages[0];

  return (
    <section id="exteriors" className="relative w-full">
      <div
        ref={pinRef}
        className="bg-blueprint-grid relative flex min-h-screen w-full items-center overflow-hidden border-b border-ivory/10 bg-navy py-20 text-ivory lg:py-24"
      >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Scroll-Controlled Exterior Canvas */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="glass-dark relative overflow-hidden rounded-3xl p-2 sm:p-3">
              <div className="aspect-video w-full overflow-hidden rounded-2xl">
                <ScrollSequenceCanvas
                  sequence={SEQUENCES.exterior}
                  progress={progress}
                  fit="contain"
                  className="h-full w-full"
                />
              </div>

              <div className="glass-dark-elevated absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between gap-4 rounded-xl px-4 py-2.5 sm:bottom-6 sm:left-6 sm:right-auto sm:min-w-[280px]">
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-soft-white">
                  {currentStage.label}
                </span>
                <span className="font-mono text-[10px] text-bronze tabular-nums">
                  {Math.round(progress * 100)}%
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] tracking-[0.15em] uppercase text-muted-grey">
              <span>Illustrative Exterior Elevation Study</span>
              <span>Stacked Stone &bull; Timber Cladding &bull; Dusk Illumination</span>
            </div>
          </div>

          {/* Right Floating Dark Glass Panel */}
          <div className="glass-dark-elevated glass-specular relative order-1 rounded-3xl p-6 sm:p-8 lg:order-2 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-bronze">
                {exteriorShowcaseContent.label}
              </span>
              <span className="rounded-full border border-ivory/15 bg-navy/60 px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-ivory/80">
                Scroll Sequence
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl leading-[1.06] font-normal tracking-tight text-soft-white sm:text-4xl lg:text-5xl">
              {exteriorShowcaseContent.heading}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
              {exteriorShowcaseContent.description}
            </p>

            <div className="mt-6 border-t border-ivory/15 pt-5">
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-bronze">
                Exterior Scope
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 text-xs text-ivory/90 sm:grid-cols-2 sm:text-sm">
                {exteriorShowcaseContent.capabilities.map((item) => (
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
                href={exteriorShowcaseContent.cta.href}
                variant="bronze"
                size="md"
              >
                <span>{exteriorShowcaseContent.cta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
