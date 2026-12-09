import { Link } from "@tanstack/react-router";
import { Check, PartyPopper } from "lucide-react";
import { useEffect } from "react";
import { BRAND_NAME, GUARANTEE_DAYS, brl2 } from "@/config/offer";
import { useTracking } from "@/hooks/useTracking";

export type UpsellProps = {
  title: string;
  subtitle: string;
  benefits: string[];
  price: number;
  oldPrice?: number;
  acceptLabel: string;
  declineLabel: string;
  acceptUrl: string;
  declineTo:
    | "/oferta-split"
    | "/oferta-planejamento"
    | "/oferta-classificacao"
    | "/oferta-checklist"
    | "/oferta-comparador"
    | "/obrigado";
  notice: string;
};

/** Página de upsell pós-compra. O aceite usa o link de compra com um clique da plataforma; a recusa segue para a próxima oferta. */
export function Upsell(p: UpsellProps) {
  useTracking();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="min-h-screen bg-navy-deep text-navy-foreground">
      <p className="bg-down px-4 py-3 text-center font-display text-sm font-extrabold text-white sm:text-base">
        <PartyPopper className="mr-2 inline size-5" aria-hidden />
        Espere! Sua compra foi aprovada. Esta oferta é exclusiva para quem acabou de comprar.
      </p>
      <main className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-highlight">
          {BRAND_NAME}
        </p>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{p.title}</h1>
        <p className="mt-4 text-base text-white/85 sm:text-lg">{p.subtitle}</p>
        <ul className="mt-8 space-y-3 rounded-2xl bg-card p-6 text-left text-card-foreground shadow-soft">
          {p.benefits.map((b) => (
            <li key={b} className="flex gap-3">
              <Check className="mt-0.5 size-5 shrink-0 text-down" aria-hidden />
              {b}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          {p.oldPrice && (
            <p className="text-sm text-white/75">
              Comprados separados: <s>{brl2(p.oldPrice)}</s>
            </p>
          )}
          <p className="font-display text-5xl font-extrabold text-highlight">{brl2(p.price)}</p>
          <p className="mt-1 text-sm text-white/75">
            Pagamento único · garantia de {GUARANTEE_DAYS} dias
          </p>
        </div>
        <a
          href={p.acceptUrl || "#"}
          className="cta-pulse mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-cta px-8 py-4 text-base font-extrabold uppercase text-cta-foreground shadow-cta sm:text-lg"
        >
          {p.acceptLabel}
        </a>
        <Link
          to={p.declineTo}
          className="mt-5 block text-sm text-white/70 underline underline-offset-4 hover:text-white"
        >
          {p.declineLabel}
        </Link>
        <p className="mt-10 text-xs text-white/60">{p.notice}</p>
      </main>
    </div>
  );
}
