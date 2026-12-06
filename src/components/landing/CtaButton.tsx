import { ArrowRight } from "lucide-react";
import { CHECKOUT_URL } from "@/config/offer";
import { useUtm, withUtm } from "@/hooks/useUtm";
import { trackCheckout } from "@/hooks/useTracking";
import { cn } from "@/lib/utils";

export function CtaButton({ label, location, className }: { label: string; location: string; className?: string }) {
  const utm = useUtm();
  return (
    <a
      href={withUtm(CHECKOUT_URL, utm)}
      onClick={() => trackCheckout(location)}
      className={cn(
        "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-cta px-6 py-4 text-center text-base font-extrabold tracking-wide text-cta-foreground shadow-cta transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:w-auto sm:text-lg",
        className,
      )}
    >
      {label}
      <ArrowRight className="size-5 shrink-0" aria-hidden />
    </a>
  );
}

export function Section({ id, tone = "white", children, className }: { id?: string; tone?: "white" | "surface" | "navy"; children: React.ReactNode; className?: string }) {
  const bg = tone === "navy" ? "bg-navy text-navy-foreground" : tone === "surface" ? "bg-surface" : "bg-background";
  return (
    <section id={id} className={cn(bg, "px-4 py-16 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionTitle({ title, subtitle, light }: { title: string; subtitle?: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className={cn("mt-4 text-base sm:text-lg", light ? "text-navy-foreground/80" : "text-muted-foreground")}>{subtitle}</p>}
    </div>
  );
}
