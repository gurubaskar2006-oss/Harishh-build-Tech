"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, MessageSquare, Phone } from "lucide-react";
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  contactConfig,
  formatEnquiryMessage,
  type EnquiryPayload,
} from "@/config/contact";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

const SERVICE_OPTIONS = [
  "Building Construction",
  "Interior Design",
  "Waterproofing",
  "Exterior Works",
  "Structural Repair",
  "Industrial Works",
  "Property Enquiry — SR HOMES (Plot No. 39)",
  "Book Site Visit",
];

export function ProjectEnquiryForm() {
  const [formData, setFormData] = useState<EnquiryPayload>({
    name: "",
    phone: "",
    location: "",
    projectType: SERVICE_OPTIONS[0],
    email: "",
  });

  const [validationError, setValidationError] = useState<string | null>(null);
  const [preparedEnquiry, setPreparedEnquiry] = useState<EnquiryPayload | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const updateField = <K extends keyof EnquiryPayload>(
    field: K,
    value: EnquiryPayload[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (validationError) setValidationError(null);
    if (preparedEnquiry) setPreparedEnquiry(null);
  };

  const validate = (): boolean => {
    if (!formData.name.trim()) {
      setValidationError("Please enter your name.");
      return false;
    }
    if (formData.phone.replace(/\D/g, "").length < 7) {
      setValidationError("Please enter a valid mobile number.");
      return false;
    }
    if (!formData.location.trim()) {
      setValidationError("Please enter your site location.");
      return false;
    }
    if (
      formData.email?.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      setValidationError("Please enter a valid email address or leave it blank.");
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;
    setIsSubmitting(true);
    setPreparedEnquiry({ ...formData });
    setTimeout(() => setIsSubmitting(false), 400);
  };

  const handleCopyBrief = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(formatEnquiryMessage(preparedEnquiry));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directWhatsAppUrl = buildWhatsAppEnquiryUrl(
    preparedEnquiry ?? formData
  );

  return (
    <div className="glass-frosted glass-specular relative rounded-3xl p-6 text-soft-white sm:p-8 lg:p-10">
      <div className="border-b border-white/14 pb-4">
        <div className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-bronze">
          Quick Enquiry
        </div>
        <h3 className="mt-1 font-display text-2xl text-soft-white sm:text-3xl">
          Book a Site Visit or Request a Callback
        </h3>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-name"
              className="block font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-ivory/85"
            >
              Name *
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Your name"
              className="glass-input mt-2 w-full rounded-xl px-3.5 py-3 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-phone"
              className="block font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-ivory/85"
            >
              Mobile Number *
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="glass-input mt-2 w-full rounded-xl px-3.5 py-3 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-location"
              className="block font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-ivory/85"
            >
              Site Location *
            </label>
            <input
              id="enquiry-location"
              name="location"
              type="text"
              required
              value={formData.location}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="City or site area"
              className="glass-input mt-2 w-full rounded-xl px-3.5 py-3 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-type"
              className="block font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-ivory/85"
            >
              Select Service *
            </label>
            <select
              id="enquiry-type"
              name="projectType"
              value={formData.projectType}
              onChange={(e) => updateField("projectType", e.target.value)}
              className="glass-input mt-2 w-full rounded-xl px-3.5 py-3 text-sm"
            >
              {SERVICE_OPTIONS.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-ivory/75"
          >
            Email <span className="font-normal text-ivory/50">(Optional)</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            value={formData.email ?? ""}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@example.com"
            className="glass-input mt-2 w-full rounded-xl px-3.5 py-3 text-sm"
          />
        </div>

        {validationError ? (
          <p
            role="alert"
            className="rounded-xl border border-bronze/50 bg-navy/70 px-3.5 py-2.5 text-xs font-medium text-ivory"
          >
            {validationError}
          </p>
        ) : null}

        {/* Primary Action Strip: Send Enquiry | WhatsApp | Call Now */}
        <div className="grid gap-3 pt-1 sm:grid-cols-3">
          <Button
            type="submit"
            variant="bronze"
            size="md"
            disabled={isSubmitting}
            className="w-full"
          >
            <span>{isSubmitting ? "Preparing..." : "Send Enquiry"}</span>
          </Button>
          <Button
            href={directWhatsAppUrl}
            external
            variant="glass-dark"
            size="md"
            className="w-full"
          >
            <MessageSquare className="h-4 w-4 text-bronze" aria-hidden="true" />
            <span>WhatsApp</span>
          </Button>
          <Button
            href={contactConfig.phoneHref}
            variant="glass-dark"
            size="md"
            className="w-full"
          >
            <Phone className="h-4 w-4 text-bronze" aria-hidden="true" />
            <span>Call Now</span>
          </Button>
        </div>

        <p className="text-[11px] leading-relaxed text-ivory/60">
          Privacy notice: Your enquiry details are prepared solely for direct
          communication with {siteConfig.brandName} via WhatsApp, email, or
          phone. No data is stored on third-party servers.
        </p>
      </form>

      {/* Honest Direct Dispatch Confirmation */}
      {preparedEnquiry ? (
        <div className="glass-subtle mt-6 rounded-2xl border border-bronze/35 p-5">
          <div className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-bronze">
            Enquiry Ready — Choose Send Channel
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ivory/85">
            Your brief is validated and formatted. Tap WhatsApp or Email below
            to dispatch it directly to {contactConfig.phoneDisplay} (Dindigul,
            Tamil Nadu).
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              href={buildWhatsAppEnquiryUrl(preparedEnquiry)}
              external
              variant="bronze"
              size="sm"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dispatch via WhatsApp</span>
            </Button>

            <Button
              href={buildMailtoEnquiryUrl(preparedEnquiry)}
              variant="glass-dark"
              size="sm"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dispatch via Email</span>
            </Button>

            <Button
              type="button"
              onClick={handleCopyBrief}
              variant="glass-dark"
              size="sm"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  <span>Copied Brief</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Brief</span>
                </>
              )}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
