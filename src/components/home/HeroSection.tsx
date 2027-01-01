"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ScrollSequenceCanvas } from "@/components/ui/ScrollSequenceCanvas";
import { Button } from "@/components/ui/Button";
import { heroContent } from "@/config/content";
import { SEQUENCES } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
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

  return (
    <section aria-label="Hero — From Blueprint to Reality" className="relative w-full">
      <div
        ref={pinRef}
        className="relative flex h-[100svh] min-h-[580px] w-full flex-col justify-end overflow-hidden bg-navy pb-10 pt-20 text-soft-white sm:h-screen sm:min-h-[660px] sm:pb-12 sm:pt-24"
      >
      {/* Full-bleed Scroll-Controlled Blueprint-to-Building Canvas */}
      <div className="absolute inset-0 z-0">
        <ScrollSequenceCanvas
          sequence={SEQUENCES.hero}
          progress={progress}
          priority
          fit="cover"
          className="h-full w-full"
        />
      </div>

      {/* Subtle directional scrim for typography legibility without hiding architecture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-navy/92 via-navy/30 to-navy/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-full bg-gradient-to-r from-navy/75 via-navy/25 to-transparent lg:w-1/2"
      />

      {/* Editorial Hero Composition */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-12">
        <div className="max-w-2xl pr-12 sm:pr-0">
          <h1 className="font-display text-[40px] leading-[1.02] font-normal tracking-[0.02em] text-soft-white sm:text-6xl lg:text-7xl xl:text-8xl">
            <span className="block">{heroContent.headlineLine1}</span>
            <span className="mt-1 block italic tracking-[0.015em] text-ivory">
              {heroContent.headlineLine2}
            </span>
          </h1>

          <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-ivory/85 sm:mt-5 sm:text-lg">
            {heroContent.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3.5">
            <Button href={heroContent.primaryCta.href} variant="primary-dark" size="lg">
              <span>{heroContent.primaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button href={heroContent.secondaryCta.href} variant="glass-dark" size="lg">
              <span>{heroContent.secondaryCta.label}</span>
            </Button>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
