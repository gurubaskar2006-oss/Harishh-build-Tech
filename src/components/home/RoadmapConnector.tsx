"use client";

import { motion, useReducedMotion } from "framer-motion";

interface RoadmapConnectorProps {
  fromStep: string;
  fromLabel: string;
  toStep: string;
  toLabel: string;
  direction: "right" | "left";
  theme: "dark-to-light" | "light-to-blueprint";
}

export function RoadmapConnector({
  fromStep,
  fromLabel,
  toStep,
  toLabel,
  direction,
  theme,
}: RoadmapConnectorProps) {
  const prefersReduced = useReducedMotion();
  const isDark = theme === "dark-to-light";

  // Solid architectural surface matching the preceding section — zero muddy grey gap
  const surfaceClass = isDark
    ? "bg-blueprint-grid border-b border-ivory/10 bg-navy text-soft-white"
    : "border-b border-navy/10 bg-soft-white text-navy";

  const curvePath =
    direction === "right"
      ? "M 180 18 C 320 96, 680 18, 820 118"
      : "M 820 18 C 680 96, 320 18, 180 118";

  const startX = direction === "right" ? 180 : 820;
  const endX = direction === "right" ? 820 : 180;
  const strokeBase = isDark ? "rgba(232,229,222,0.16)" : "rgba(16,24,32,0.14)";
  const pillClass = isDark
    ? "glass-dark-elevated glass-specular border-bronze/40 text-soft-white"
    : "border-navy/15 bg-navy text-soft-white shadow-[0_14px_34px_rgba(16,24,32,0.18)]";

  return (
    <div aria-hidden="true" className={`relative overflow-hidden ${surfaceClass}`}>
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        {/* Compact Glass Roadmap Step Pill */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border px-5 py-2 text-xs ${pillClass}`}
        >
          <span className="inline-flex items-center gap-2 font-sans font-semibold tracking-[0.14em] uppercase">
            <span className="font-mono text-bronze">{fromStep}</span>
            <span className="text-ivory/85">{fromLabel}</span>
          </span>
          <motion.span
            animate={prefersReduced ? undefined : { x: [0, 4, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="text-bronze"
          >
            →
          </motion.span>
          <span className="inline-flex items-center gap-2 font-sans font-semibold tracking-[0.14em] uppercase">
            <span className="font-mono text-bronze">{toStep}</span>
            <span className="text-soft-white">{toLabel}</span>
          </span>
        </motion.div>

        {/* Animated Self-Drawing Curved SVG Roadmap Arrow */}
        <svg
          viewBox="0 0 1000 138"
          className="-mt-2 h-24 w-full max-w-5xl overflow-visible sm:h-28 lg:h-32"
          fill="none"
        >
          <defs>
            <linearGradient
              id={`roadmapGrad-${fromStep}`}
              x1={direction === "right" ? "0%" : "100%"}
              y1="0%"
              x2={direction === "right" ? "100%" : "0%"}
              y2="0%"
            >
              <stop offset="0%" stopColor="rgba(196,154,98,0.45)" />
              <stop offset="55%" stopColor="#C49A62" />
              <stop offset="100%" stopColor="#F0D8B1" />
            </linearGradient>
            <filter
              id={`roadmapGlow-${fromStep}`}
              x="-20%"
              y="-40%"
              width="140%"
              height="180%"
            >
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <marker
              id={`roadmapArrow-${fromStep}`}
              viewBox="0 0 14 14"
              refX="8"
              refY="7"
              markerWidth="9"
              markerHeight="9"
              orient="auto"
            >
              <path d="M 1 1.5 L 12 7 L 1 12.5 L 3.8 7 Z" fill="#C49A62" />
            </marker>
          </defs>

          {/* Subtle architectural base guide */}
          <path
            d={curvePath}
            stroke={strokeBase}
            strokeWidth="2"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />

          {/* Soft glow trail drawn on scroll */}
          <motion.path
            d={curvePath}
            stroke="rgba(196,154,98,0.28)"
            strokeWidth="9"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Primary bronze animated curve */}
          <motion.path
            d={curvePath}
            stroke={`url(#roadmapGrad-${fromStep})`}
            strokeWidth="3"
            strokeLinecap="round"
            filter={`url(#roadmapGlow-${fromStep})`}
            markerEnd={`url(#roadmapArrow-${fromStep})`}
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Animated glowing pulse orb continuously travelling along the curve */}
          {!prefersReduced && (
            <circle
              r="5.5"
              fill="#F5E1BE"
              filter={`url(#roadmapGlow-${fromStep})`}
            >
              <animateMotion
                dur="2.3s"
                repeatCount="indefinite"
                path={curvePath}
              />
            </circle>
          )}

          {/* Start anchor dot + subtle pulsing ring */}
          <circle
            cx={startX}
            cy="18"
            r="6"
            fill={isDark ? "#101820" : "#F5F5F2"}
            stroke="#C49A62"
            strokeWidth="2.5"
          />
          {!prefersReduced && (
            <motion.circle
              cx={startX}
              cy="18"
              r="6"
              stroke="#C49A62"
              strokeWidth="1.5"
              fill="none"
              animate={{ r: [6, 15], opacity: [0.7, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}

          {/* End halo pulse */}
          {!prefersReduced && (
            <motion.circle
              cx={endX}
              cy="118"
              r="7"
              stroke="#C49A62"
              strokeWidth="1.5"
              fill="none"
              animate={{ r: [7, 19], opacity: [0.65, 0] }}
              transition={{
                duration: 1.8,
                delay: 0.9,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          )}
        </svg>
      </div>
    </div>
  );
}
