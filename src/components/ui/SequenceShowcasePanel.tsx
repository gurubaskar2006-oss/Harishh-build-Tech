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
          setScrollProgress(self.progress);
        },
      });
      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={wrapperRef} className={className}>
      <div className="relative overflow-hidden rounded-2xl border border-navy/15 bg-navy shadow-[0_24px_60px_rgba(16,24,32,0.18)]">
        <div className="aspect-video w-full">
          <ScrollSequenceCanvas
            sequence={sequence}
            progress={scrollProgress}
            fit="cover"
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}
