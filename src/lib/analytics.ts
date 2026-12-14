export type AnalyticsEventName =
  | "cta_click"
  | "whatsapp_click"
  | "enquiry_submit"
  | "portfolio_interaction"
  | "service_select";

interface EventParams {
  category?: string;
  label?: string;
  value?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Fires optional frontend analytics events to Google Analytics 4 / GTM if loaded.
 * Never throws or blocks user flows when analytics scripts are absent.
 */
export function trackEvent(eventName: AnalyticsEventName, params: EventParams = {}): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, {
        event_category: params.category || "engagement",
        event_label: params.label || "",
        value: params.value || ""
      });
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params
      });
    }
  } catch {
    // Analytics must remain completely non-blocking
  }
}
