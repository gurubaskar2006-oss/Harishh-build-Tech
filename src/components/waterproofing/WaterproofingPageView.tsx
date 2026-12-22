"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Droplets,
  FlaskConical,
  Grid2x2,
  Layers,
  ShieldCheck,
  Sparkles,
  Sun,
  Wrench,
} from "lucide-react";
import { waterproofingDivisionContent } from "@/config/content";
import {
  newVsOldWaterproofing,
  waterproofingHeroContent,
  waterproofingMindmapNodes,
  waterproofingWorks,
  type WaterproofingMindmapNode,
} from "@/config/waterproofing";
import { Button } from "@/components/ui/Button";

function MindmapIcon({ name }: { name: WaterproofingMindmapNode["iconName"] }) {
  const cls = "h-5 w-5";
  if (name === "building") return <Building2 className={cls} aria-hidden="true" />;
  if (name === "layers") return <Layers className={cls} aria-hidden="true" />;
  if (name === "droplets") return <Droplets className={cls} aria-hidden="true" />;
  if (name === "wrench") return <Wrench className={cls} aria-hidden="true" />;
  if (name === "flask") return <FlaskConical className={cls} aria-hidden="true" />;
  if (name === "grid") return <Grid2x2 className={cls} aria-hidden="true" />;
  if (name === "sun") return <Sun className={cls} aria-hidden="true" />;
  return <Sparkles className={cls} aria-hidden="true" />;
}

export function WaterproofingPageView() {
  const prefersReduced = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState<string>(
    waterproofingMindmapNodes[0].id
  );

  const activeNode =
    waterproofingMindmapNodes.find((n) => n.id === activeNodeId) ??
    waterproofingMindmapNodes[0];

  const fadeUp = {
    initial: prefersReduced ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 as const },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <div className="bg-navy text-ivory">
      {/* 1. OPENING SECTION — INTERACTIVE HEXAGONAL MINDMAP (from HBT_WP_PROFILE.pdf p.4) */}
      <section className="bg-blueprint-grid relative overflow-hidden border-b border-ivory/10 bg-navy pb-20 pt-32 lg:pb-28 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bronze/8 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-bronze"
            >
              {waterproofingHeroContent.eyebrow}
            </motion.div>
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-4 font-display text-4xl leading-[1.04] font-normal tracking-tight text-soft-white sm:text-5xl lg:text-6xl"
            >
              {waterproofingHeroContent.heading}
            </motion.h1>
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg"
            >
              {waterproofingHeroContent.subtitle}
            </motion.p>
          </div>

          {/* Interactive Architectural Hexagonal Mindmap — Desktop */}
          <div className="mt-14 hidden lg:block">
            <div className="relative mx-auto h-[660px] w-full max-w-[1060px]">
              {/* Layer 0: Architectural Compass Rings & Curved Connectors (strictly behind cards) */}
              <svg
                viewBox="0 0 1060 660"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(196,154,98,0.28)" />
                    <stop offset="55%" stopColor="rgba(196,154,98,0.06)" />
                    <stop offset="100%" stopColor="rgba(196,154,98,0)" />
                  </radialGradient>
                  <linearGradient id="activeSpoke" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E8D2AE" />
                    <stop offset="100%" stopColor="#C49A62" />
                  </linearGradient>
                  <filter id="lineGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Soft radial backdrop glow behind hub */}
                <circle cx="530" cy="330" r="240" fill="url(#hubGlow)" />

                {/* Subtle architectural blueprint concentric ellipses */}
                <ellipse
                  cx="530"
                  cy="330"
                  rx="420"
                  ry="258"
                  fill="none"
                  stroke="rgba(196,154,98,0.11)"
                  strokeWidth="1"
                  strokeDasharray="2 7"
                />
                <ellipse
                  cx="530"
                  cy="330"
                  rx="365"
                  ry="226"
                  fill="none"
                  stroke="rgba(232,229,222,0.12)"
                  strokeWidth="1"
                />
                <circle
                  cx="530"
                  cy="330"
                  r="142"
                  fill="none"
                  stroke="rgba(196,154,98,0.22)"
                  strokeWidth="1"
                  strokeDasharray="6 8"
                />

                {/* Degree tick marks around outer orbit */}
                {Array.from({ length: 24 }).map((_, i) => {
                  const a = (i * 15 * Math.PI) / 180;
                  const r1x = 420;
                  const r1y = 258;
                  const r2x = i % 3 === 0 ? 434 : 426;
                  const r2y = i % 3 === 0 ? 266 : 262;
                  return (
                    <line
                      key={i}
                      x1={530 + Math.cos(a) * r1x}
                      y1={330 + Math.sin(a) * r1y}
                      x2={530 + Math.cos(a) * r2x}
                      y2={330 + Math.sin(a) * r2y}
                      stroke={
                        i % 3 === 0
                          ? "rgba(196,154,98,0.38)"
                          : "rgba(232,229,222,0.14)"
                      }
                      strokeWidth={i % 3 === 0 ? 1.5 : 1}
                    />
                  );
                })}

                {/* Curved architectural bezier connectors from hub perimeter to node */}
                {waterproofingMindmapNodes.map((node, idx) => {
                  const rad = (node.angleDeg * Math.PI) / 180;
                  const cx = 530;
                  const cy = 330;
                  const startR = 114;
                  const sx = cx + Math.cos(rad) * startR;
                  const sy = cy + Math.sin(rad) * startR;
                  const tx = cx + Math.cos(rad) * 365;
                  const ty = cy + Math.sin(rad) * 226;

                  // Slight perpendicular curve for organic engineering flow
                  const midX = (sx + tx) / 2;
                  const midY = (sy + ty) / 2;
                  const perp = idx % 2 === 0 ? 18 : -18;
                  const ctrlX = midX - Math.sin(rad) * perp;
                  const ctrlY = midY + Math.cos(rad) * perp;
                  const pathD = `M ${sx} ${sy} Q ${ctrlX} ${ctrlY} ${tx} ${ty}`;
                  const isActive = node.id === activeNodeId;

                  return (
                    <g key={node.id}>
                      {/* Base dashed path */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke={
                          isActive
                            ? "url(#activeSpoke)"
                            : "rgba(232,229,222,0.2)"
                        }
                        strokeWidth={isActive ? 2.6 : 1.2}
                        strokeDasharray={isActive ? "none" : "4 6"}
                        filter={isActive ? "url(#lineGlow)" : undefined}
                      />

                      {/* Animated travelling signal dot on the active branch */}
                      {isActive && !prefersReduced && (
                        <circle r="4.5" fill="#F2DFBE" filter="url(#lineGlow)">
                          <animateMotion
                            dur="1.8s"
                            repeatCount="indefinite"
                            path={pathD}
                          />
                        </circle>
                      )}

                      {/* Anchor node dot on inner orbit ring */}
                      <circle
                        cx={sx}
                        cy={sy}
                        r={isActive ? 4.5 : 3}
                        fill={isActive ? "#C49A62" : "#243746"}
                        stroke={
                          isActive ? "#F5F5F2" : "rgba(196,154,98,0.45)"
                        }
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Layer 2: Central Hexagonal Hub (true hex geometry, generous sizing so all text fits cleanly) */}
              <motion.div
                initial={prefersReduced ? false : { scale: 0.86, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-1/2 top-1/2 z-20 flex h-[260px] w-[246px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              >
                {/* Outer bronze hexagonal rim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-bronze via-bronze/40 to-arch-blue/60 shadow-[0_0_70px_rgba(196,154,98,0.3)]"
                  style={{
                    clipPath:
                      "polygon(50% 0%, 96% 24%, 96% 76%, 50% 100%, 4% 76%, 4% 24%)",
                  }}
                />
                {/* Inner deep navy hexagonal surface */}
                <div
                  className="relative flex h-[252px] w-[238px] flex-col items-center justify-center bg-gradient-to-b from-[#1a2733] via-[#121b24] to-[#0e151c] px-7 py-6 text-center"
                  style={{
                    clipPath:
                      "polygon(50% 0%, 96% 24%, 96% 76%, 50% 100%, 4% 76%, 4% 24%)",
                  }}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-bronze/40 bg-bronze/15 text-bronze shadow-inner">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="mt-2.5 font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-bronze">
                    Division Core
                  </div>
                  <div className="mt-1 font-display text-[22px] leading-[1.1] text-soft-white">
                    Waterproofing
                    <br />
                    Solutions
                  </div>
                </div>
              </motion.div>

              {/* Subtle Interactive Hint directly below the hexagon hub */}
              <div
                className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-bronze/35 bg-[#121b24]/92 px-3.5 py-1 font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-bronze shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
                style={{ top: "calc(50% + 144px)" }}
              >
                Hover It
              </div>

              {/* Layer 1: 8 Surrounding Architectural Node Cards */}
              {waterproofingMindmapNodes.map((node, idx) => {
                const rad = (node.angleDeg * Math.PI) / 180;
                const leftPct = 50 + (Math.cos(rad) * 365 * 100) / 1060;
                const topPct = 50 + (Math.sin(rad) * 226 * 100) / 660;
                const isActive = node.id === activeNodeId;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: isActive ? 1.06 : 1 }}
                    transition={{
                      duration: 0.35,
                      delay: prefersReduced ? 0 : 0.1 + idx * 0.04,
                    }}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                    }}
                    className={`group absolute z-10 flex w-[224px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left backdrop-blur-md transition-all duration-200 ${
                      isActive
                        ? "border-bronze bg-[#1b2733]/95 text-soft-white shadow-[0_18px_48px_rgba(196,154,98,0.28),inset_0_1px_0_rgba(255,255,255,0.16)]"
                        : "border-white/15 bg-[#121a22]/95 text-ivory/88 shadow-[0_10px_28px_rgba(0,0,0,0.35)] hover:border-bronze/55 hover:bg-[#17212b]/95 hover:text-soft-white"
                    }`}
                  >
                    {/* Active left accent bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-2.5 left-0 w-1 rounded-r-full transition-opacity ${
                        isActive ? "bg-bronze opacity-100" : "opacity-0"
                      }`}
                    />
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? "border-bronze bg-bronze text-navy shadow-[0_0_20px_rgba(196,154,98,0.45)]"
                          : "border-bronze/25 bg-bronze/10 text-bronze group-hover:border-bronze/50"
                      }`}
                    >
                      <MindmapIcon name={node.iconName} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] tracking-[0.14em] text-bronze/85">
                        {num}
                      </div>
                      <div className="mt-0.5 font-sans text-xs leading-snug font-semibold">
                        {node.shortLabel}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Responsive Mindmap Grid — Mobile / Tablet */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:hidden">
            {waterproofingMindmapNodes.map((node) => {
              const isActive = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                    isActive
                      ? "border-bronze bg-bronze/20 text-soft-white"
                      : "glass-dark border-white/12 text-ivory/85"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isActive ? "bg-bronze text-navy" : "bg-white/8 text-bronze"
                    }`}
                  >
                    <MindmapIcon name={node.iconName} />
                  </span>
                  <span className="font-sans text-xs font-semibold leading-snug">
                    {node.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Active Mindmap Detail Panel */}
          <div className="mx-auto mt-8 max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="glass-dark-elevated flex flex-col gap-4 rounded-3xl border border-bronze/30 p-6 sm:flex-row sm:items-center sm:p-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bronze text-navy">
                  <MindmapIcon name={activeNode.iconName} />
                </div>
                <div>
                  <div className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-bronze">
                    Selected Specialist Solution
                  </div>
                  <h2 className="mt-1 font-display text-2xl text-soft-white">
                    {activeNode.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/80">
                    {activeNode.summary}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 2. ZIGZAG WATERPROOFING WORKS SHOWCASE (animated alternating rows) */}
      <section className="border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-arch-blue">
              Executed Waterproofing Works
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              Field-Proven Flooring, Repair &amp; Seepage Protection.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-blueprint/80 sm:text-base">
              Documented industrial, healthcare, institutional, and structural waterproofing works executed by our specialist team across Tamil Nadu.
            </p>
          </motion.div>

          <div className="relative mt-16 space-y-16 lg:space-y-24">
            {/* Subtle center vertical timeline guide on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-4 left-1/2 hidden w-px -translate-x-1/2 bg-navy/12 lg:block"
            />

            {waterproofingWorks.map((work, idx) => {
              const imageFirst = idx % 2 === 0;
              return (
                <motion.article
                  key={work.id}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, x: imageFirst ? -28 : 28 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Center timeline dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-soft-white bg-bronze shadow-sm lg:block"
                  />

                  {/* Photo Side */}
                  <div
                    className={`${
                      imageFirst ? "lg:order-1" : "lg:order-2"
                    } lg:col-span-6`}
                  >
                    <div className="group overflow-hidden rounded-3xl border border-navy/12 bg-navy p-2.5 shadow-[0_24px_60px_rgba(16,24,32,0.12)]">
                      {work.beforeImage ? (
                        <div className="grid grid-cols-2 gap-2">
                          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy">
                            <Image
                              src={work.beforeImage}
                              alt={work.beforeAlt ?? work.imageAlt}
                              fill
                              sizes="(max-width: 1024px) 50vw, 24vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="absolute left-2.5 top-2.5 rounded-full bg-navy/85 px-2.5 py-0.5 font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-ivory">
                              Before
                            </span>
                          </div>
                          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy">
                            <Image
                              src={work.image}
                              alt={work.imageAlt}
                              fill
                              sizes="(max-width: 1024px) 50vw, 24vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="absolute left-2.5 top-2.5 rounded-full bg-bronze px-2.5 py-0.5 font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-navy">
                              After
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                          <Image
                            src={work.image}
                            alt={work.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 48vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Narrative Side */}
                  <div
                    className={`${
                      imageFirst ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
                    } lg:col-span-6`}
                  >
                    <div className="inline-flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-bronze">
                        {work.number}
                      </span>
                      <span className="h-px w-6 bg-bronze/60" aria-hidden="true" />
                      <span className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-arch-blue">
                        {work.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl leading-[1.1] text-navy sm:text-4xl">
                      {work.title}
                    </h3>

                    <div className="mt-2 font-sans text-xs font-semibold tracking-[0.1em] uppercase text-bronze">
                      {work.location}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-blueprint/85 sm:text-base">
                      {work.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {work.highlights.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-navy/12 bg-ivory px-3.5 py-1.5 font-sans text-xs font-medium text-navy/90"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MAIN HOME WATERPROOFING SECTION CONTENT (no Architectural Approach or Other Services) */}
      <section className="bg-blueprint-grid border-b border-ivory/10 bg-blueprint py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Systems List */}
            <motion.div {...fadeUp} className="lg:col-span-6">
              <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-bronze">
                {waterproofingDivisionContent.label}
              </div>
              <h2 className="mt-4 font-display text-4xl leading-[1.06] font-normal tracking-tight text-soft-white sm:text-5xl">
                {waterproofingDivisionContent.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ivory/82">
                {waterproofingDivisionContent.description}
              </p>

              <div className="mt-8 border-t border-ivory/15 pt-6">
                <div className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-bronze">
                  Waterproofing, Flooring &amp; Structural Repair Systems
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-ivory/88 sm:grid-cols-2">
                  {waterproofingDivisionContent.services.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button href="/contact" variant="bronze" size="md">
                  <span>Request a Waterproofing Inspection</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>

            {/* 4-Step Execution Method */}
            <motion.div {...fadeUp} className="lg:col-span-6">
              <div className="glass-frosted glass-specular relative rounded-3xl p-6 sm:p-8">
                <div className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-bronze">
                  Waterproofing Execution Method
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {waterproofingDivisionContent.process.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-white/12 bg-navy/40 p-5"
                    >
                      <div className="font-mono text-[11px] font-semibold text-bronze">
                        0{item.step}
                      </div>
                      <div className="mt-1 font-sans text-xs font-semibold tracking-[0.08em] uppercase text-soft-white">
                        {item.title}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-ivory/80">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* New Building & Old Building Waterproofing (from PDF p.23) */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {newVsOldWaterproofing.map((card) => (
              <motion.div
                key={card.label}
                {...fadeUp}
                className="glass-dark rounded-3xl border border-white/12 p-7"
              >
                <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-bronze">
                  {card.label}
                </div>
                <h3 className="mt-2 font-display text-3xl text-soft-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/82">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
