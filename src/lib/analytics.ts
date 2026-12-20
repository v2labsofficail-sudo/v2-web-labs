export type AnalyticsEventName =
  | "form_submit"
  | "whatsapp_click"
  | "phone_click"
  | "cta_click";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Push a conversion or engagement event to GTM dataLayer and gtag (when available).
 */
export function trackEvent(
  event: AnalyticsEventName,
  params: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;

  const payload = {
    event,
    page_path: window.location.pathname,
    ...params,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}
