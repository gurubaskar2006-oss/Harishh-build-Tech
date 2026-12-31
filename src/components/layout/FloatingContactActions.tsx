"use client";

import { MessageCircle, Phone } from "lucide-react";
import { contactConfig } from "@/config/contact";

export function FloatingContactActions() {
  const whatsappUrl = `https://wa.me/${contactConfig.whatsappNumber.replace(/\D/g, "")}`;

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with HARISHH BUILD TECH on WhatsApp"
        className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-[#1E7F4F] px-3.5 text-soft-white shadow-[0_10px_28px_rgba(4,10,16,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#23945d] sm:px-4"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden font-sans text-xs font-semibold tracking-[0.06em] sm:inline">
          WhatsApp
        </span>
      </a>

      <a
        href={contactConfig.phoneHref}
        aria-label={`Call HARISHH BUILD TECH at ${contactConfig.phoneDisplay}`}
        className="group inline-flex h-12 items-center gap-2 rounded-full border border-bronze/50 bg-navy px-3.5 text-soft-white shadow-[0_10px_28px_rgba(4,10,16,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blueprint hover:text-bronze sm:px-4"
      >
        <Phone className="h-5 w-5 shrink-0 text-bronze" aria-hidden="true" />
        <span className="hidden font-sans text-xs font-semibold tracking-[0.06em] sm:inline">
          Call Now
        </span>
      </a>
    </div>
  );
}
