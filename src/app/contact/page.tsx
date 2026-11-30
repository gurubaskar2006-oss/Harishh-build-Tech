import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Project Enquiry | HARISHH BUILD TECH",
  description:
    "Contact HARISHH BUILD TECH in Dindigul, Tamil Nadu (+91 97877 43487, harishtech.sivamani@gmail.com) for building construction, waterproofing, and structural repair enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="CONTACT HARISHH BUILD TECH"
        title="Discuss Your Construction or Waterproofing Project."
        description="Reach our Dindigul office by phone, WhatsApp, or email, or prepare your project enquiry brief below."
      />
      <ContactSection />
    </>
  );
}
