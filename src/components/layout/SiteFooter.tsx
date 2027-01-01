import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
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

            {/* Official Brand Icons — Connect With Us */}
            <div className="mt-6">
              <div className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-bronze">
                Connect With Us
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                <a
                  href={`https://wa.me/${contactConfig.whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-[#25D366] transition-all hover:-translate-y-0.5 hover:border-[#25D366]/60 hover:bg-white/14"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  title="Instagram — official profile URL pending confirmation"
                  aria-label="Instagram (official link pending confirmation)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-[#E4405F] transition-all hover:-translate-y-0.5 hover:border-[#E4405F]/60 hover:bg-white/14"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  title="Facebook — official profile URL pending confirmation"
                  aria-label="Facebook (official link pending confirmation)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-[#1877F2] transition-all hover:-translate-y-0.5 hover:border-[#1877F2]/60 hover:bg-white/14"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  title="YouTube — official channel URL pending confirmation"
                  aria-label="YouTube (official link pending confirmation)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-[#FF0000] transition-all hover:-translate-y-0.5 hover:border-[#FF0000]/60 hover:bg-white/14"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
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
                Instagram, Facebook &amp; YouTube official URLs awaiting final client link.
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
