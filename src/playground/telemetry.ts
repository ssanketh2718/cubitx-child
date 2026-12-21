/**
 * Privacy-safe, DPDP-aligned funnel telemetry for CubitX.
 * Never records child names, emails, answer text, or persistent tracking IDs.
 * Sends events only when VITE_ANALYTICS_URL is configured at build time.
 */
export type FunnelEvent =
  | "hero_cta_click"
  | "day1_language_switch"
  | "class_play_start"
  | "class_play_finish"
  | "whatsapp_share"
  | "checkout_start"
  | "school_pilot_click"
  | "sheet_print";

export function track(event: FunnelEvent, props?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;
  const endpoint = import.meta.env.VITE_ANALYTICS_URL as string | undefined;
  const payload = JSON.stringify({
    event,
    path: window.location.pathname,
    props: props ?? {},
    ts: Date.now(),
  });
  if (endpoint) {
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(endpoint, new Blob([payload], { type: "application/json" }));
      } else {
        void fetch(endpoint, { method: "POST", body: payload, keepalive: true, headers: { "Content-Type": "application/json" } });
      }
    } catch {
      // Telemetry must never break user flows.
    }
  }
}

export function whatsappUrl(message: string) {
  return "https://wa.me/?text=" + encodeURIComponent(message);
}
