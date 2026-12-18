import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { getProjectBySlug, portfolioProjects } from "@/config/projects";
import { Platinum3DViewer } from "@/components/home/Platinum3DViewer";

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.seo.title,
    description: project.seo.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = portfolioProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <PageBanner
        eyebrow={`${project.category} • ${project.discipline}`}
        title={project.title}
        description={project.summary}
      />

      <section className="border-b border-navy/10 bg-soft-white py-16 text-navy lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-2 font-sans font-semibold text-xs tracking-[0.15em] uppercase text-arch-blue hover:text-bronze"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          {/* Primary Project Showcase: 360° 3D Model for Platinum, Photography otherwise */}
          {project.category === "Platinum" ? (
            <Platinum3DViewer
              buildingId={project.platinumModelId ?? "platinum-01"}
              hideSelector
            />
          ) : (
            <div className="glass-light rounded-3xl p-2.5">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-navy">
                <Image
                  src={project.coverImage}
                  alt={`${project.title} — ${project.location} by HARISHH BUILD TECH`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* Before & After Comparison if supplied */}
          {project.beforeAfter ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="glass-light rounded-3xl p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy">
                  <Image
                    src={project.beforeAfter.beforeImage}
                    alt={`${project.title} — Before`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-2.5 px-2 font-sans font-semibold text-[10px] tracking-[0.16em] uppercase text-blueprint">
                  Before Treatment
                </div>
              </div>
              <div className="glass-light rounded-3xl p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy">
                  <Image
                    src={project.beforeAfter.afterImage}
                    alt={`${project.title} — After`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-2.5 px-2 font-sans font-semibold text-[10px] tracking-[0.16em] uppercase text-bronze">
                  After Treatment
                </div>
              </div>
            </div>
          ) : null}

          {/* Project Narrative & Scope */}
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-sans font-semibold text-[11px] tracking-[0.18em] uppercase text-bronze">
                {project.category} &bull; {project.location}
              </div>
              <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">
                Project Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-blueprint/90">
                {project.narrative}
              </p>

              <div className="mt-8 border-t border-navy/12 pt-6">
                <h3 className="font-sans font-semibold text-[11px] tracking-[0.18em] uppercase text-arch-blue">
                  Executed Scope
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.scopeHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-navy/90"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="glass-ivory rounded-3xl p-6">
                <div className="font-sans font-semibold text-[11px] tracking-[0.18em] uppercase text-bronze">
                  Project Reference
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-blueprint/70">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-navy">{project.location}</dd>
                  </div>
                  {project.clientReference ? (
                    <div>
                      <dt className="font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-blueprint/70">
                        Client / Site Reference
                      </dt>
                      <dd className="mt-0.5 text-navy">{project.clientReference}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-blueprint/70">
                      Source Record
                    </dt>
                    <dd className="mt-0.5 text-navy">{project.sourceProfile}</dd>
                  </div>
                </dl>
              </div>

              {project.secondaryImage ? (
                <div className="glass-light rounded-3xl p-2.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                    <Image
                      src={project.secondaryImage}
                      alt={`${project.title} additional view`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ) : null}

              <Button href="/contact" variant="primary-light" size="lg" className="w-full">
                <span>Enquire About a Similar Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="bg-ivory py-16 text-navy">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl text-navy">
            More Completed Projects
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="glass-light group rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-bronze/60"
              >
                <div className="font-sans font-semibold text-[10px] tracking-[0.16em] uppercase text-bronze">
                  {item.category} &bull; {item.location}
                </div>
                <h3 className="mt-2 font-display text-2xl text-navy group-hover:text-bronze">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-blueprint/80">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
