"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/config/projects";
import { Button } from "@/components/ui/Button";
import type { ProjectCategory } from "@/types/architecture";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
  "Interiors",
  "Waterproofing",
  "Structural Repairs",
  "Infrastructure",
];

interface ProjectShowcaseSectionProps {
  maxItems?: number;
}

export function ProjectShowcaseSection({ maxItems }: ProjectShowcaseSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  const displayedProjects = maxItems
    ? filteredProjects.slice(0, maxItems)
    : filteredProjects;

  return (
    <section
      id="projects"
      className="border-b border-navy/10 bg-ivory py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-arch-blue">
              07 / COMPLETED PROJECT PORTFOLIO
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              Real Projects Across Tamil Nadu
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blueprint/85">
              Completed residential buildings, commercial clinics, interior works,
              industrial epoxy &amp; hot-top flooring, waterproofing, and structural
              repairs from HARISHH BUILD TECH.
            </p>
          </div>
          {maxItems ? (
            <Button href="/projects" variant="glass-light" size="sm">
              <span>View All {portfolioProjects.length} Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          ) : null}
        </div>

        {/* Glass Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="glass-light mt-8 inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-3.5 py-2 font-sans text-xs font-medium transition-all ${
                  active
                    ? "bg-navy text-soft-white shadow-sm"
                    : "text-navy/80 hover:bg-navy/6 hover:text-navy"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="glass-light group flex flex-col overflow-hidden rounded-3xl p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-bronze/60"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                <Image
                  src={project.coverImage}
                  alt={`${project.title} — ${project.location} by HARISHH BUILD TECH`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="glass-dark-elevated absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-bronze">
                  {project.category}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between px-2.5 pb-2.5 pt-4">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.15em] uppercase text-arch-blue">
                    <span>{project.location}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-navy/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2 font-display text-2xl text-navy">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-blueprint/85">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-navy/10 pt-3 font-mono text-[10px] tracking-[0.12em] uppercase text-blueprint/75">
                  {project.sourceProfile}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
