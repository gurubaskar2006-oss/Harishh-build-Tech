"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  INTERIOR_CATEGORIES,
  interiorGalleryItems,
  type InteriorCategory,
} from "@/config/homepage";
import { Button } from "@/components/ui/Button";

export function InteriorGallerySection() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    useState<InteriorCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "All"
      ? interiorGalleryItems
      : interiorGalleryItems.filter((i) => i.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, filtered.length]);

  return (
    <section
      id="interior-gallery"
      className="border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-arch-blue">
              <span className="mr-2 font-mono text-bronze">04</span>
              Interior Design Gallery
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              Tailored Living Spaces &amp; Joinery.
            </h2>
          </div>
          <Button href="/#contact" variant="primary-light" size="sm">
            <span>Interior Enquiry</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {INTERIOR_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 font-sans text-xs font-semibold tracking-[0.06em] transition-colors ${
                  active
                    ? "border-navy bg-navy text-soft-white"
                    : "border-navy/14 bg-ivory/60 text-navy hover:border-bronze/60"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Photo-First Gallery Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group cursor-pointer overflow-hidden rounded-3xl border border-navy/10 bg-navy p-2 text-left shadow-[0_14px_34px_rgba(16,24,32,0.08)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {item.isIllustrative ? (
                    <span className="absolute right-3 top-3 rounded-full bg-navy/85 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-bronze">
                      Illustrative
                    </span>
                  ) : null}
                </div>
                <div className="flex items-center justify-between gap-3 px-2.5 py-3 text-soft-white">
                  <div>
                    <div className="font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-bronze">
                      {item.category}
                    </div>
                    <div className="mt-0.5 font-display text-xl leading-snug">
                      {item.title}
                    </div>
                  </div>
                  <span className="shrink-0 font-sans text-[10px] uppercase tracking-[0.12em] text-ivory/65">
                    View
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-navy/20 bg-ivory/60 px-6 py-12 text-center">
            <div className="font-display text-2xl text-navy">
              {selectedCategory} Photographs Pending Client Approval
            </div>
            <p className="mx-auto mt-2 max-w-md text-sm text-blueprint/80">
              Approved project photography for this category will be published once
              confirmed by HARISHH BUILD TECH.
            </p>
          </div>
        )}
      </div>

      {/* Full-Screen Accessible Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={filtered[lightboxIndex].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/95 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
              className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-2.5 text-soft-white hover:bg-bronze hover:text-navy"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {filtered.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + filtered.length) % filtered.length
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-2.5 text-soft-white hover:bg-bronze hover:text-navy sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % filtered.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-2.5 text-soft-white hover:bg-bronze hover:text-navy sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            ) : null}

            <div
              className="w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black">
                <Image
                  src={filtered[lightboxIndex].image}
                  alt={filtered[lightboxIndex].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-soft-white">
                <div>
                  <span className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-bronze">
                    {filtered[lightboxIndex].category}
                  </span>
                  <div className="font-display text-2xl">
                    {filtered[lightboxIndex].title}
                  </div>
                </div>
                <span className="font-sans text-xs text-ivory/75">
                  {filtered[lightboxIndex].location}
                </span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
