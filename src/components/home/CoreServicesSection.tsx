"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { coreServicesCards } from "@/config/homepage";

export function CoreServicesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="core-services"
      className="border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-arch-blue">
              <span className="mr-2 font-mono text-bronze">01</span>
              Our Core Services
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              Six Specialized Civil, Interior &amp; Industrial Capabilities.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 self-start font-sans text-xs font-semibold tracking-[0.14em] uppercase text-navy transition-colors hover:text-bronze lg:self-auto"
          >
            <span>All Services</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {coreServicesCards.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: prefersReduced ? 0 : (idx % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={service.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-ivory/65 p-3 shadow-[0_14px_38px_rgba(16,24,32,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-bronze/55 hover:bg-white hover:shadow-[0_22px_50px_rgba(16,24,32,0.12)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="glass-dark-elevated absolute left-3 top-3 rounded-lg border border-bronze/35 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-bronze"
                  >
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-2.5 pb-2 pt-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl leading-snug text-navy transition-colors group-hover:text-blueprint">
                        {service.title}
                      </h3>
                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy/12 text-navy transition-colors group-hover:border-bronze group-hover:bg-bronze group-hover:text-navy">
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-blueprint/82">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-arch-blue transition-colors group-hover:text-bronze">
                    Explore Service →
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
