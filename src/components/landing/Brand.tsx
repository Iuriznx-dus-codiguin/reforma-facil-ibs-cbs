import { BRAND_NAME } from "@/config/offer";
export function Brand() {
  return <a href="/" className="brand" aria-label={`${BRAND_NAME} — início`}><span className="brand-mark" aria-hidden>rf<span>.</span></span><span>{BRAND_NAME}<small>IBS & CBS · 2026—2033</small></span></a>;
}
