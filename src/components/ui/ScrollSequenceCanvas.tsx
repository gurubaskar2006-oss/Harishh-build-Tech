"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { SequenceAsset } from "@/types/architecture";

interface ScrollSequenceCanvasProps {
  sequence: SequenceAsset;
  /** Normalized scroll progress 0..1 */
  progress: number;
  /** Whether to preload immediately (true for Hero) or lazy-load near viewport */
  priority?: boolean;
  /** "cover" for full-bleed desktop hero, "contain" to preserve full architectural width */
  fit?: "cover" | "contain";
  className?: string;
}

function getFrameUrl(basePath: string, index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `${basePath}/frame_${num}.webp`;
}

export function ScrollSequenceCanvas({
  sequence,
  progress,
  priority = false,
  fit = "cover",
  className = "",
}: ScrollSequenceCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<Array<HTMLImageElement | null>>([]);
  const loadedSetRef = useRef<Set<number>>(new Set());
  const progressRef = useRef<number>(progress);
  const rafRef = useRef<number | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [shouldPreload, setShouldPreload] = useState(priority);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Lazy-trigger preloading for below-the-fold sequences
  useEffect(() => {
    if (priority || shouldPreload || prefersReducedMotion) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority, shouldPreload, prefersReducedMotion]);

  // Draw helper with nearest-loaded-frame fallback & aspect-preserving scaling
  const drawFrame = (targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const total = sequence.frameCount;
    const clamped = Math.max(0, Math.min(total - 1, targetIndex));

    let img = framesRef.current[clamped];
    if (!img || !loadedSetRef.current.has(clamped)) {
      // Find nearest loaded frame so scrolling never flashes blank
      let fallback: HTMLImageElement | null = null;
      for (let offset = 1; offset < total; offset++) {
        const left = clamped - offset;
        const right = clamped + offset;
        if (left >= 0 && loadedSetRef.current.has(left) && framesRef.current[left]) {
          fallback = framesRef.current[left];
          break;
        }
        if (right < total && loadedSetRef.current.has(right) && framesRef.current[right]) {
          fallback = framesRef.current[right];
          break;
        }
      }
      img = fallback;
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const canvasRatio = cw / ch;
    const imgRatio = iw / ih;

    ctx.clearRect(0, 0, cw, ch);

    let drawW = cw;
    let drawH = ch;
    let offsetX = 0;
    let offsetY = 0;

    if (fit === "cover") {
      if (canvasRatio > imgRatio) {
        drawW = cw;
        drawH = cw / imgRatio;
        offsetY = (ch - drawH) * 0.5;
      } else {
        drawH = ch;
        drawW = ch * imgRatio;
        offsetX = (cw - drawW) * 0.5;
      }
    } else {
      if (canvasRatio > imgRatio) {
        drawH = ch;
        drawW = ch * imgRatio;
        offsetX = (cw - drawW) * 0.5;
      } else {
        drawW = cw;
        drawH = cw / imgRatio;
        offsetY = (ch - drawH) * 0.5;
      }
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Progressive batched preloading: keyframes first, then remaining frames
  useEffect(() => {
    if (!shouldPreload || prefersReducedMotion) return;

    let cancelled = false;
    const total = sequence.frameCount;
    framesRef.current = new Array(total).fill(null);
    loadedSetRef.current.clear();

    const keyframeIndices = [
      0,
      total - 1,
      Math.floor(total * 0.25),
      Math.floor(total * 0.5),
      Math.floor(total * 0.75),
    ];

    const remainingIndices: number[] = [];
    for (let i = 0; i < total; i++) {
      if (!keyframeIndices.includes(i)) remainingIndices.push(i);
    }

    const queue = [...keyframeIndices, ...remainingIndices];

    const loadIndex = (idx: number) =>
      new Promise<void>((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.src = getFrameUrl(sequence.basePath, idx);
        img.onload = () => {
          if (!cancelled) {
            framesRef.current[idx] = img;
            loadedSetRef.current.add(idx);
            if (idx === 0) {
              setFirstFrameReady(true);
              const target = Math.round(
                progressRef.current * (sequence.frameCount - 1)
              );
              drawFrame(target);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    const runBatches = async () => {
      // Load frame 0 immediately first
      await loadIndex(0);
      const batchSize = 6;
      for (let i = 1; i < queue.length; i += batchSize) {
        if (cancelled) break;
        const batch = queue.slice(i, i + batchSize);
        await Promise.all(batch.map(loadIndex));
      }
    };

    runBatches();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldPreload, prefersReducedMotion, sequence.basePath, sequence.frameCount]);

  // ResizeObserver for crisp DPR-aware canvas dimensions
  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      const target = Math.round(progressRef.current * (sequence.frameCount - 1));
      drawFrame(target);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, sequence.frameCount, fit]);

  // Render on progress change via requestAnimationFrame
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      const target = Math.round(progress * (sequence.frameCount - 1));
      drawFrame(target);
    });
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress, prefersReducedMotion, sequence.frameCount]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-navy ${className}`}
    >
      {/* Initial / Reduced-motion poster */}
      <Image
        src={prefersReducedMotion ? sequence.poster : sequence.startPoster}
        alt={sequence.alt}
        fill
        priority={priority}
        sizes={priority ? "100vw" : "(max-width: 1024px) 100vw, 75vw"}
        className={`object-${fit} transition-opacity duration-500 ${
          firstFrameReady && !prefersReducedMotion ? "opacity-0" : "opacity-100"
        }`}
      />

      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-label={sequence.alt}
          role="img"
          className="relative z-10 block h-full w-full"
        />
      )}
    </div>
  );
}
