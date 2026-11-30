"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ScrollSequenceCanvas } from "@/components/ui/ScrollSequenceCanvas";
import { Button } from "@/components/ui/Button";
import { heroContent } from "@/config/content";
import { SEQUENCES } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const pinEl = pinRef.current;
    if (!pinEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = ScrollTrigger.create({
        trigger: pinEl,
        start: "top top",
        end: () => (window.innerWidth >= 1024 ? "+=150%" : "+=95%"),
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
    [...SEQUENCES.hero.stages].reverse().find((s) => progress >= s.threshold) ??
    SEQUENCES.hero.stages[0];

  const currentFrame = Math.min(
    SEQUENCES.hero.frameCount,
    Math.max(1, Math.round(progress * (SEQUENCES.hero.frameCount - 1)) + 1)
  );

  return (
    <section aria-label="Hero — From Blueprint to Reality" className="relative w-full">
      <div
        ref={pinRef}
        className="relative flex h-screen min-h-[660px] w-full flex-col justify-end overflow-hidden bg-navy pb-8 pt-24 text-soft-white sm:pb-12"
      >
      {/* Full-bleed Scroll-Controlled Blueprint-to-Building Canvas */}
      <div className="absolute inset-0 z-0">
        <ScrollSequenceCanvas
          sequence={SEQUENCES.hero}
          progress={progress}
          priority
          fit={isMobile ? "contain" : "cover"}
          className="h-full w-full"
        />
      </div>

      {/* Subtle directional scrim for typography legibility without hiding architecture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-navy/90 via-navy/25 to-navy/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-full bg-gradient-to-r from-navy/75 via-navy/25 to-transparent lg:w-1/2"
      />

      {/* Editorial Hero Composition & Floating Glass Telemetry */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-12">
        <div className="max-w-2xl">
          <div className="glass-dark inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-bronze" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ivory/90">
              {heroContent.eyebrow}
            </span>
          </div>

          <h1 className="mt-5 font-display text-5xl leading-[0.94] font-normal tracking-tight text-soft-white sm:text-6xl lg:text-7xl xl:text-8xl">
            <span className="block">{heroContent.headlineLine1}</span>
            <span className="mt-1 block italic text-ivory">
              {heroContent.headlineLine2}
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/85 sm:text-lg">
            {heroContent.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button href={heroContent.primaryCta.href} variant="primary-dark" size="lg">
              <span>{heroContent.primaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button href={heroContent.secondaryCta.href} variant="glass-dark" size="lg">
              <span>{heroContent.secondaryCta.label}</span>
            </Button>
          </div>
        </div>

        {/* Floating Glass Scroll-Sequence Stage Indicator */}
        <div className="glass-dark-elevated glass-specular relative w-full max-w-xs rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-ivory/70">
            <span>Scroll Transformation</span>
            <span className="tabular-nums text-bronze">
              {String(currentFrame).padStart(2, "0")} / {SEQUENCES.hero.frameCount}
            </span>
          </div>

          <div className="mt-2 font-sans text-sm font-medium text-soft-white">
            {currentStage.label}
          </div>

          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-ivory/15">
            <div
              className="h-full rounded-full bg-bronze transition-[width] duration-75"
              style={{ width: `${Math.max(4, Math.round(progress * 100))}%` }}
            />
          </div>

          <div className="mt-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-ivory/65">
            <ArrowDown className="h-3 w-3 text-bronze" aria-hidden="true" />
            <span>Scroll to transform blueprint</span>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
