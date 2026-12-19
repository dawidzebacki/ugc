// Thin analytics layer (PLAN.md, section 12). Components only call `track()`;
// the vendor is plugged in at one place (`transport`) once Dawid picks a tool.

export type EventName =
  | "video_open"
  | "video_complete"
  | "sound_on"
  | "hook_variant_switch"
  | "email_copy"
  | "mailto_click"
  | "calendly_click"
  | "brand_page_view";

export type EventProps = {
  slug?: string;
  [key: string]: string | number | boolean | undefined;
};

type Transport = (event: EventName, props: EventProps) => void;

/** Set by <AnalyticsContext> on brand pages; every event then carries `brand: slug`. */
let brand: string | undefined;
export const setBrand = (slug: string | undefined) => {
  brand = slug;
};

// TODO(dawid): analytics tool is not chosen yet (phase 5). No vendor code ships until then.
const transport: Transport | null = null;

export function track(event: EventName, props: EventProps = {}) {
  const payload = brand ? { ...props, brand } : props;
  if (process.env.NODE_ENV !== "production")
    console.debug("[track]", event, payload);
  // Vendor-neutral hook: anything (a vendor script, the e2e tests) can listen for this.
  window.dispatchEvent(
    new CustomEvent("ugc:track", { detail: { event, props: payload } }),
  );
  transport?.(event, payload);
}
