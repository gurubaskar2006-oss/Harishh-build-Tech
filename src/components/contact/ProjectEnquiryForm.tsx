"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, MessageSquare } from "lucide-react";
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  formatEnquiryMessage,
  type EnquiryPayload,
} from "@/config/contact";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

const PROJECT_TYPES = [
  "Building Construction (Residential / Commercial / Industrial)",
  "Specialist Waterproofing & Flooring",
  "Structural Repair & Retrofitting",
  "Civil Infrastructure Works",
  "Interior Works & Modular Kitchen",
  "Exterior Works & Elevation",
];

export function ProjectEnquiryForm() {
  const [formData, setFormData] = useState<EnquiryPayload>({
    name: "",
    email: "",
    phone: "",
    projectType: PROJECT_TYPES[0],
    location: "",
    description: "",
  });

  const [validationError, setValidationError] = useState<string | null>(null);
  const [preparedEnquiry, setPreparedEnquiry] = useState<EnquiryPayload | null>(
    null
  );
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setValidationError("Please enter a valid email address.");
      return false;
    }
    if (formData.phone.replace(/\D/g, "").length < 7) {
      setValidationError("Please enter a valid contact phone number.");
      return false;
    }
    if (!formData.location.trim()) {
      setValidationError("Please share the project city or site location.");
      return false;
    }
    if (!formData.description.trim()) {
      setValidationError("Please provide a brief description of your project.");
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handlePrepareEnquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setPreparedEnquiry({ ...formData });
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

  return (
    <div className="glass-frosted glass-specular relative rounded-3xl p-6 text-soft-white sm:p-8 lg:p-10">
      <div className="border-b border-white/14 pb-4">
        <div className="font-sans font-semibold text-[10px] tracking-[0.18em] uppercase text-bronze">
          Project Enquiry Brief
        </div>
        <h3 className="mt-1 font-display text-2xl text-soft-white sm:text-3xl">
          Share Your Requirements
        </h3>
      </div>

      <form onSubmit={handlePrepareEnquiry} noValidate className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-name"
              className="block font-sans font-semibold text-[11px] tracking-[0.14em] uppercase text-ivory/85"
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
              placeholder="Your full name"
              className="glass-input mt-2 w-full rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-email"
              className="block font-sans font-semibold text-[11px] tracking-[0.14em] uppercase text-ivory/85"
            >
              Email *
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@example.com"
              className="glass-input mt-2 w-full rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-phone"
              className="block font-sans font-semibold text-[11px] tracking-[0.14em] uppercase text-ivory/85"
            >
              Phone *
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="glass-input mt-2 w-full rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-type"
              className="block font-sans font-semibold text-[11px] tracking-[0.14em] uppercase text-ivory/85"
            >
              Project Type *
            </label>
            <select
              id="enquiry-type"
              name="projectType"
              value={formData.projectType}
              onChange={(e) => updateField("projectType", e.target.value)}
              className="glass-input mt-2 w-full rounded-xl px-3.5 py-2.5 text-sm"
            >
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-location"
            className="block font-sans font-semibold text-[11px] tracking-[0.14em] uppercase text-ivory/85"
          >
            Site Location / City *
          </label>
          <input
            id="enquiry-location"
            name="location"
            type="text"
            required
            value={formData.location}
            onChange={(e) => updateField("location", e.target.value)}
            placeholder="Dindigul, Coimbatore, Tiruppur, or site location"
            className="glass-input mt-2 w-full rounded-xl px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-description"
            className="block font-sans font-semibold text-[11px] tracking-[0.14em] uppercase text-ivory/85"
          >
            Project Description *
          </label>
          <textarea
            id="enquiry-description"
            name="description"
            rows={4}
            required
            value={formData.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Share your scope (construction, waterproofing, industrial flooring, interiors, or renovation) and site details."
            className="glass-input mt-2 w-full rounded-xl px-3.5 py-2.5 text-sm"
          />
        </div>

        {validationError ? (
          <p
            role="alert"
            className="rounded-xl border border-bronze/50 bg-navy/60 px-3.5 py-2.5 text-xs font-medium text-ivory"
          >
            {validationError}
          </p>
        ) : null}

        <Button type="submit" variant="primary-light" size="lg" className="w-full">
          Prepare Enquiry &amp; Choose Send Channel
        </Button>
      </form>

      {/* Honest Direct Dispatch Options */}
      {preparedEnquiry ? (
        <div className="glass-subtle mt-6 rounded-2xl p-5">
          <div className="font-sans font-semibold text-[11px] tracking-[0.16em] uppercase text-bronze">
            Enquiry Brief Ready — Send to {siteConfig.brandName}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ivory/85">
            Your project brief is validated and formatted. Choose WhatsApp or Email
            below to dispatch it directly to our Dindigul office.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              href={buildWhatsAppEnquiryUrl(preparedEnquiry)}
              external
              variant="bronze"
              size="sm"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </Button>

            <Button
              href={buildMailtoEnquiryUrl(preparedEnquiry)}
              variant="glass-dark"
              size="sm"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send via Email</span>
            </Button>

            <Button type="button" onClick={handleCopyBrief} variant="glass-dark" size="sm">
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
