import { BRAND_NAME } from "@/config/offer";

export function Brand({ className = "" }: { className?: string }) {
  return (
    <a
      href="/"
      className={`inline-flex items-center gap-2.5 font-display font-extrabold ${className}`}
      aria-label={`${BRAND_NAME} — início`}
    >
      <span
        className="grid size-9 place-items-center rounded-lg bg-highlight text-sm font-extrabold text-navy"
        aria-hidden
      >
        rf
      </span>
      <span className="leading-tight">
        {BRAND_NAME}
        <small className="block text-[10px] font-medium uppercase tracking-widest opacity-70">
          IBS &amp; CBS · 2026—2033
        </small>
      </span>
    </a>
  );
}
