"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { signatureProjects } from "@/config/homepage";
import { Button } from "@/components/ui/Button";

export function SignatureProjectsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="signature-projects"
      className="bg-blueprint-grid border-b border-ivory/10 bg-navy py-20 text-ivory lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/14 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-bronze">
              <span className="mr-2 font-mono text-ivory/75">02</span>
              Our Signature Projects
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-soft-white sm:text-5xl">
              Silver, Gold &amp; Platinum Flagship Works.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ivory/75 sm:text-base">
            Selected flagship residences showcasing our three build tiers. Explore
            the full portfolio for all completed civil, interior, and waterproofing projects.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {signatureProjects.map((project, idx) => (
            <motion.article
              key={project.tier}
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: prefersReduced ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={project.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/14 bg-[#141f29] transition-all duration-300 hover:-translate-y-1 hover:border-bronze/60 hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Tier Banner Bar matching PDF Page 1 */}
                <div className="flex items-center justify-between border-y border-bronze/35 bg-navy px-5 py-3">
                  <span className="font-sans text-xs font-bold tracking-[0.22em] uppercase text-bronze">
                    {project.tier}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-bronze transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-2xl leading-snug text-soft-white transition-colors group-hover:text-bronze">
                      {project.title}
                    </h3>
                    <div className="mt-1.5 font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-ivory/65">
                      {project.location}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/78">
                      {project.summary}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/projects" variant="bronze" size="lg">
            <span>View All Projects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
