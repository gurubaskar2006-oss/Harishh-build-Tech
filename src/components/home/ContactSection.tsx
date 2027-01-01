import { ExternalLink, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { contactSectionContent } from "@/config/content";
import {
  additionalContactNumbers,
  buildWhatsAppEnquiryUrl,
  contactConfig,
} from "@/config/contact";
import { siteConfig } from "@/config/site";
import { ProjectEnquiryForm } from "@/components/contact/ProjectEnquiryForm";

export function ContactSection() {
  const quickWhatsAppUrl = buildWhatsAppEnquiryUrl({
    name: "",
    email: "",
    phone: "",
    projectType: "Building Construction / Waterproofing Enquiry",
    location: "",
    description: `I would like to discuss a project with ${siteConfig.brandName}.`,
  });

  return (
    <section
      id="contact"
      className="bg-blueprint-grid relative overflow-hidden bg-navy py-20 text-ivory lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Verified Office & Contact Details */}
          <div className="lg:col-span-5">
            <div className="font-sans font-semibold text-[11px] tracking-[0.2em] uppercase text-bronze">
              {contactSectionContent.label}
            </div>
            <h2 className="mt-4 font-display text-4xl leading-[1.06] font-normal tracking-tight text-soft-white sm:text-5xl">
              {contactSectionContent.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/80">
              {contactSectionContent.description}
            </p>

            <div className="glass-subtle glass-specular relative mt-10 space-y-5 rounded-3xl p-6">
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <div>
                  <div className="font-sans font-semibold text-[10px] tracking-[0.16em] uppercase text-muted-grey">
                    Phone &amp; Landline
                  </div>
                  <a
                    href={contactConfig.phoneHref}
                    className="mt-1 block text-sm font-medium text-soft-white hover:text-bronze"
                  >
                    {contactConfig.phoneDisplay}
                  </a>
                  <a
                    href={additionalContactNumbers.phoneHref}
                    className="mt-0.5 block text-sm font-medium text-soft-white hover:text-bronze"
                  >
                    Ph: {additionalContactNumbers.phoneDisplay}
                  </a>
                  <a
                    href={additionalContactNumbers.landlineHref}
                    className="mt-0.5 block text-sm font-medium text-ivory/85 hover:text-bronze"
                  >
                    Landline: {additionalContactNumbers.landlineDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <div>
                  <div className="font-sans font-semibold text-[10px] tracking-[0.16em] uppercase text-muted-grey">
                    Email
                  </div>
                  <a
                    href={`mailto:${contactConfig.email}`}
                    className="mt-1 block break-all text-sm text-soft-white hover:text-bronze"
                  >
                    {contactConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MessageSquare
                  className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-sans font-semibold text-[10px] tracking-[0.16em] uppercase text-muted-grey">
                    WhatsApp
                  </div>
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm text-soft-white underline decoration-bronze/60 underline-offset-4 hover:text-bronze"
                  >
                    <span>Message on WhatsApp ({contactConfig.phoneDisplay})</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <div>
                  <div className="font-sans font-semibold text-[10px] tracking-[0.16em] uppercase text-muted-grey">
                    Dindigul Office
                  </div>
                  <address className="mt-1 text-sm leading-relaxed not-italic text-ivory/85">
                    {contactConfig.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={contactConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-sans font-semibold text-[11px] tracking-[0.14em] uppercase text-bronze hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Frosted Glass Form */}
          <div className="lg:col-span-7">
            <ProjectEnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
