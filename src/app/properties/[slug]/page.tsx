import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin, MessageSquare, Phone } from "lucide-react";
import {
  getPropertyBySlug,
  propertyListings,
} from "@/config/properties";
import { buildWhatsAppEnquiryUrl, contactConfig } from "@/config/contact";
import { Button } from "@/components/ui/Button";
import { ContactSection } from "@/components/home/ContactSection";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return propertyListings.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: property.seo.title,
    description: property.seo.description,
    alternates: { canonical: `/properties/${property.slug}` },
  };
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const waUrl = buildWhatsAppEnquiryUrl({
    name: "",
    phone: "",
    location: property.location,
    projectType: `Property Enquiry — ${property.name}`,
    description: `I would like to confirm current availability and book a site visit for ${property.name}.`,
  });

  return (
    <>
      <section className="bg-blueprint-grid border-b border-ivory/10 bg-navy pb-16 pt-32 text-ivory lg:pb-20 lg:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-bronze hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Properties</span>
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex rounded-full border border-bronze/40 bg-bronze/15 px-3.5 py-1 font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-bronze">
                Status: {property.availabilityStatus}
              </div>
              <h1 className="mt-4 font-display text-4xl leading-[1.06] text-soft-white sm:text-5xl">
                {property.name}
              </h1>
              <div className="mt-3 inline-flex items-center gap-2 text-sm text-ivory/80">
                <MapPin className="h-4 w-4 text-bronze" aria-hidden="true" />
                <span>{property.location}</span>
              </div>

              <dl className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-white/14 bg-white/[0.04] p-5">
                <div>
                  <dt className="font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-bronze">
                    Plot Area
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-soft-white">
                    {property.plotArea}
                  </dd>
                </div>
                <div>
                  <dt className="font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-bronze">
                    Built-up Area
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-soft-white">
                    {property.builtUpArea}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 text-base leading-relaxed text-ivory/82">
                {property.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#contact" variant="bronze" size="md">
                  <span>Book Site Visit</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href={waUrl} external variant="glass-dark" size="md">
                  <MessageSquare className="h-4 w-4 text-bronze" aria-hidden="true" />
                  <span>WhatsApp</span>
                </Button>
                <Button href={contactConfig.phoneHref} variant="glass-dark" size="md">
                  <Phone className="h-4 w-4 text-bronze" aria-hidden="true" />
                  <span>Call Now</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-black/30 p-2.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                  <Image
                    src={property.coverImage}
                    alt={property.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {property.isIllustrativeImage ? (
                    <span className="absolute left-3 top-3 rounded-full bg-navy/88 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-bronze backdrop-blur-sm">
                      Illustrative Elevation • Photo Pending Approval
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
