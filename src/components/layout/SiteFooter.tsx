import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contactConfig } from "@/config/contact";
import { primaryServicesData } from "@/config/services";
import { Button } from "@/components/ui/Button";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ivory/10 bg-navy text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="font-sans font-semibold text-[11px] tracking-[0.2em] uppercase text-bronze">
              {siteConfig.tagline}
            </div>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-soft-white sm:text-4xl">
              {siteConfig.brandName}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-grey">
              {siteConfig.description}
            </p>
            <div className="mt-3 font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-bronze/90">
              Est. {siteConfig.establishedYear} &bull; {siteConfig.baiMembership}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="/contact" variant="glass-dark" size="md">
                <span>Start a Project Enquiry</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            {/* Verified Connect With Us channels */}
            <div className="mt-6">
              <div className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-bronze">
                Connect With Us
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                <a
                  href={`https://wa.me/${contactConfig.whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect on WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-[#25D366] transition-all hover:-translate-y-0.5 hover:border-[#25D366]/60 hover:bg-white/14"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={contactConfig.phoneHref}
                  aria-label={`Call ${contactConfig.phoneDisplay}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-bronze transition-all hover:-translate-y-0.5 hover:border-bronze/60 hover:bg-white/14"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${contactConfig.email}`}
                  aria-label={`Email ${contactConfig.email}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-soft-white transition-all hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/14"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-2 text-[10px] leading-relaxed text-muted-grey/80">
                Instagram, Facebook, YouTube &amp; LinkedIn links pending official client confirmation.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="sm:col-span-4 lg:col-span-2">
            <div className="font-sans font-semibold text-[11px] tracking-[0.18em] uppercase text-bronze">
              Company
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link href="/" className="hover:text-bronze">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-bronze">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-bronze">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-bronze">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/properties" className="hover:text-bronze">
                  Properties
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-bronze">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="sm:col-span-4 lg:col-span-3">
            <div className="font-sans font-semibold text-[11px] tracking-[0.18em] uppercase text-bronze">
              Divisions &amp; Services
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              {primaryServicesData.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-bronze"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="sm:col-span-4 lg:col-span-3">
            <div className="font-sans font-semibold text-[11px] tracking-[0.18em] uppercase text-bronze">
              Office &amp; Enquiries
            </div>
            <dl className="mt-4 space-y-3.5 text-sm text-ivory/80">
              <div>
                <dt className="font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-muted-grey">
                  Phone / WhatsApp
                </dt>
                <dd className="mt-0.5">
                  <a href={contactConfig.phoneHref} className="hover:text-bronze">
                    {contactConfig.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-muted-grey">
                  Email
                </dt>
                <dd className="mt-0.5 break-all">
                  <a
                    href={`mailto:${contactConfig.email}`}
                    className="hover:text-bronze"
                  >
                    {contactConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-muted-grey">
                  Address
                </dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-muted-grey">
                  {contactConfig.addressLines.join(" ")}
                </dd>
                <dd className="mt-1.5">
                  <a
                    href={contactConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-sans font-semibold text-[10px] tracking-[0.12em] uppercase text-bronze hover:underline"
                  >
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-muted-grey sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="font-sans font-semibold text-[10px] tracking-[0.16em] uppercase text-muted-grey/80">
            Developed by 6th Civilians Corporation
          </p>
        </div>
      </div>
    </footer>
  );
}
