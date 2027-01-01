export type ConversionEventName =
  | "contact_form_submit"
  | "whatsapp_click"
  | "call_now_click"
  | "book_site_visit_click"
  | "project_enquiry_click"
  | "service_enquiry_click"
  | "directions_click"
  | "social_outbound_click";

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string | number | boolean>
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Privacy-safe conversion tracking helper.
 * NEVER pass customer names, phone numbers, email addresses, or enquiry text.
 */
export function trackEvent(name: ConversionEventName, params?: EventParams): void {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, string | number | boolean> = {};
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        cleanParams[key] = value;
      }
    }
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", name, cleanParams);
  }
}
