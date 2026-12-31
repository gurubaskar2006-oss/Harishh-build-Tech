import Image from "next/image";
import { ArrowUpRight, MapPin, MessageSquare } from "lucide-react";
import { propertyListings } from "@/config/properties";
import { buildWhatsAppEnquiryUrl } from "@/config/contact";
import { Button } from "@/components/ui/Button";

export function PropertiesSection() {
  return (
    <section
      id="properties"
      className="border-b border-navy/10 bg-ivory py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-arch-blue">
              <span className="mr-2 font-mono text-bronze">06</span>
              Properties for Sale
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              Featured Ready &amp; Upcoming Listings.
            </h2>
          </div>
          <Button href="/properties" variant="glass-light" size="sm">
            <span>All Properties</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 space-y-8">
          {propertyListings.map((property) => {
            const waUrl = buildWhatsAppEnquiryUrl({
              name: "",
              phone: "",
              location: property.location,
              projectType: `Property Enquiry — ${property.name}`,
              description: `I would like to confirm availability and book a site visit for ${property.name}.`,
            });

            return (
              <article
                key={property.slug}
                className="grid overflow-hidden rounded-3xl border border-navy/12 bg-navy text-soft-white shadow-[0_24px_60px_rgba(16,24,32,0.16)] lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] w-full bg-navy lg:col-span-6 lg:aspect-auto lg:min-h-[360px]">
                  <Image
                    src={property.coverImage}
                    alt={property.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {property.isIllustrativeImage ? (
                    <span className="absolute left-4 top-4 rounded-full border border-bronze/45 bg-navy/88 px-3 py-1 font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-bronze backdrop-blur-sm">
                      Illustrative Elevation • Photo Pending Approval
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 lg:p-11">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-bronze/15 px-3 py-1 font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-bronze">
                      Status: {property.availabilityStatus}
                    </div>
                    <h3 className="mt-4 font-display text-3xl text-soft-white sm:text-4xl">
                      {property.name}
                    </h3>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-sm text-ivory/80">
                      <MapPin className="h-4 w-4 text-bronze" aria-hidden="true" />
                      <span>{property.location}</span>
                    </div>

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/12 py-5">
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

                    <p className="mt-5 text-sm leading-relaxed text-ivory/78">
                      {property.summary}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button
                      href={`/properties/${property.slug}`}
                      variant="bronze"
                      size="md"
                    >
                      <span>View Property</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button href="/#contact" variant="glass-dark" size="md">
                      <span>Book Site Visit</span>
                    </Button>
                    <Button href={waUrl} external variant="glass-dark" size="md">
                      <MessageSquare className="h-4 w-4 text-bronze" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
