import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { CHECKOUT_URL } from "@/config/offer";
import { useUtm, withUtm } from "@/hooks/useUtm";
import { trackCheckout } from "@/hooks/useTracking";
import { cn } from "@/lib/utils";

/** Âncora da seção da oferta: para onde vão os botões do meio da página. */
export const OFFER_ANCHOR = "#oferta";

export function CtaButton({
  label,
  location,
  className,
  href,
  toCheckout = false,
}: {
  label: string;
  location: string;
  className?: string;
  href?: string;
  /** true: abre o checkout. false (padrão): rola até a seção da oferta. */
  toCheckout?: boolean;
}) {
  const utm = useUtm();
  const dest = href ?? (toCheckout ? withUtm(CHECKOUT_URL, utm) : OFFER_ANCHOR);
  return (
    <a
      href={dest}
      onClick={() => {
        if (toCheckout) trackCheckout(location);
      }}
      className={cn(
        "cta-pulse inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-cta px-6 py-4 text-center text-[0.95rem] font-extrabold uppercase tracking-wide text-cta-foreground shadow-cta transition hover:brightness-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-8 sm:text-lg",
        className,
      )}
    >
      {label}
      <ArrowRight className="size-5 shrink-0" aria-hidden />
    </a>
  );
}

type Tone = "white" | "surface" | "navy" | "deep";
const tones: Record<Tone, string> = {
  white: "bg-background",
  surface: "bg-surface",
  navy: "bg-navy text-navy-foreground",
  deep: "bg-navy-deep grid-bg text-navy-foreground",
};

export function Section({
  id,
  tone = "white",
  children,
  className,
}: {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn(tones[tone], "px-4 py-14 sm:py-20", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionTitle({
  title,
  subtitle,
  light,
}: {
  title: ReactNode;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg",
            light ? "text-navy-foreground/80" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Palavra de destaque amarela, usada nos títulos das seções escuras. */
export function Hl({ children }: { children: ReactNode }) {
  return <span className="text-highlight">{children}</span>;
}
