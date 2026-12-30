"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/config/projects";
import type { ProjectCategory } from "@/types/architecture";

type CategoryFilter = "All" | ProjectCategory;

const CATEGORY_TABS: Array<{ id: CategoryFilter; label: string }> = [
  { id: "All", label: "All Projects" },
  { id: "Silver", label: "Silver" },
  { id: "Gold", label: "Gold" },
  { id: "Platinum", label: "Platinum" },
  { id: "Waterproofing", label: "Waterproofing" },
];

interface ProjectShowcaseSectionProps {
  maxItems?: number;
  initialCount?: number;
}

export function ProjectShowcaseSection({
  maxItems,
  initialCount,
}: ProjectShowcaseSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [expanded, setExpanded] = useState(false);

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  const visibleLimit = maxItems ?? (!expanded && initialCount ? initialCount : undefined);
  const displayedProjects = visibleLimit
    ? filteredProjects.slice(0, visibleLimit)
    : filteredProjects;
  const remainingCount = filteredProjects.length - displayedProjects.length;
  const canToggleExpand =
    !maxItems &&
    typeof initialCount === "number" &&
    filteredProjects.length > initialCount;

  return (
    <section
      id="projects"
      className="border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Architectural Portfolio Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-arch-blue">
              COMPLETED PROJECT PORTFOLIO
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              OUR PROJECTS
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blueprint/85 sm:text-base">
              Explore our portfolio of construction projects and specialised
              waterproofing solutions.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 self-start font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-navy transition-colors hover:text-bronze lg:self-auto"
          >
            <span>Dedicated Portfolio Page</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Understated Horizontal Category Selector */}
        <div className="mt-8 border-b border-navy/12">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="-mb-px flex flex-wrap gap-6 sm:gap-8"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(tab.id);
                    setExpanded(false);
                  }}
                  className={`relative pb-3.5 font-sans text-xs font-medium tracking-[0.08em] uppercase transition-colors sm:text-sm ${
                    active ? "text-navy" : "text-blueprint/65 hover:text-navy"
                  }`}
                >
                  <span>{tab.label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-bronze"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Portfolio Grid */}
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
        >
          {displayedProjects.map((project, index) => {
            const isFeatured =
              selectedCategory === "All" &&
              index === 0 &&
              displayedProjects.length > 2;
            const projectNumber = String(index + 1).padStart(2, "0");

            return (
              <article
                key={project.slug}
                className={isFeatured ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col focus-visible:outline-bronze"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-ivory ${
                      isFeatured ? "aspect-[16/9]" : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={project.coverImage}
                      alt={`${project.title} — ${project.location} by HARISHH BUILD TECH`}
                      fill
                      sizes={
                        isFeatured
                          ? "(max-width: 768px) 100vw, 66vw"
                          : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                    <span
                      aria-hidden="true"
                      className="glass-dark-elevated absolute left-3 top-3 z-10 inline-flex items-center justify-center rounded-xl border border-bronze/40 px-2.5 py-1 font-mono text-xs font-semibold tracking-[0.12em] text-bronze shadow-md"
                    >
                      {projectNumber}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase">
                        <span className="text-bronze">
                          {projectNumber} &bull; {project.category} &bull;{" "}
                          {project.discipline}
                        </span>
                        <span className="text-arch-blue">{project.location}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl leading-snug text-navy transition-colors group-hover:text-blueprint sm:text-[26px]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-blueprint/80">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-4 inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-navy transition-colors group-hover:text-bronze">
                      <span>View Project</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </motion.div>

        {/* See More / Show Less Toggle (Homepage) */}
        {canToggleExpand ? (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-soft-white shadow-[0_14px_34px_rgba(16,24,32,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blueprint hover:text-bronze"
            >
              <span>
                {expanded
                  ? "Show Less Projects"
                  : `See More Projects (${remainingCount} More)`}
              </span>
            </button>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-ivory/70 px-6 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-navy transition-colors hover:border-bronze/60 hover:text-bronze"
            >
              <span>Full Portfolio</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
