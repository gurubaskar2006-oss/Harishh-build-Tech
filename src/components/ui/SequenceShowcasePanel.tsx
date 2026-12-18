"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSequenceCanvas } from "@/components/ui/ScrollSequenceCanvas";
import type { SequenceAsset } from "@/types/architecture";

gsap.registerPlugin(ScrollTrigger);

interface SequenceShowcasePanelProps {
  sequence: SequenceAsset;
  className?: string;
}

export function SequenceShowcasePanel({
  sequence,
  className = "",
}: SequenceShowcasePanelProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);

  const progress = manualOverride !== null ? manualOverride : scrollProgress;

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 0.5,
        onUpdate: (self) => {
          setManualOverride(null);
          setScrollProgress(self.progress);
        },
      });
      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  const currentStage =
    [...sequence.stages].reverse().find((s) => progress >= s.threshold) ??
    sequence.stages[0];

  const frameNumber = Math.min(
    sequence.frameCount,
    Math.max(1, Math.round(progress * (sequence.frameCount - 1)) + 1)
  );

  return (
    <div ref={wrapperRef} className={`space-y-3 ${className}`}>
      <div className="relative overflow-hidden rounded-2xl border border-navy/15 bg-navy shadow-[0_24px_60px_rgba(16,24,32,0.18)]">
        <div className="aspect-video w-full">
          <ScrollSequenceCanvas
            sequence={sequence}
            progress={progress}
            fit="cover"
            className="h-full w-full"
          />
        </div>

        {/* Floating Glass Stage & Scrubber Control */}
        <div className="glass-dark-elevated absolute inset-x-3 bottom-3 z-20 flex flex-col gap-2.5 rounded-xl px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-bronze" aria-hidden="true" />
            <span className="font-sans font-semibold text-[11px] tracking-[0.14em] uppercase text-soft-white">
              {currentStage.label}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor={`scrub-${sequence.id}`} className="sr-only">
              Scrub architectural transformation frames
            </label>
            <input
              id={`scrub-${sequence.id}`}
              type="range"
              min={0}
              max={100}
              value={Math.round(progress * 100)}
              onChange={(e) => setManualOverride(Number(e.target.value) / 100)}
              className="h-1.5 w-32 cursor-pointer accent-bronze sm:w-40"
            />
            <span className="font-sans font-semibold text-[10px] tracking-[0.14em] text-ivory/75 tabular-nums">
              {String(frameNumber).padStart(2, "0")}/{sequence.frameCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
