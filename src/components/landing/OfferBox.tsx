import { AlertTriangle, Gift, Lock, Check } from "lucide-react";
import {
  INSTALLMENTS_TEXT,
  OLD_PRICE,
  PROMO_END_ISO,
  SHOW_COUNTDOWN,
  SHOW_OLD_PRICE,
  VAGAS_RESTANTES,
  brl2,
} from "@/config/offer";
import { useOfferPrice } from "@/hooks/useOffer";
import { bonuses } from "./BonusStack";
import { Countdown, UrgencyBadge } from "./Countdown";
import { CtaButton, Section } from "./CtaButton";
import { ProductCollage } from "./Mockups";
import { items } from "./WhatYouGet";

export function OfferBox() {
  const price = useOfferPrice();
  const active = Date.now() < Date.parse(PROMO_END_ISO);
  const end = new Date(PROMO_END_ISO).toLocaleDateString("pt-BR", {
    timeZone: "America/Sao_Paulo",
  });
  return (
    <Section id="oferta" tone="navy" className="pt-0 sm:pt-0">
      <div className="mx-auto max-w-lg text-center">
        {SHOW_COUNTDOWN && (
          <div className="mb-8 space-y-4">
            <UrgencyBadge />
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-highlight">
              Aproveite o preço de lançamento
            </p>
            <Countdown />
          </div>
        )}
        <div className="relative rounded-3xl border-2 border-highlight bg-card p-6 text-left text-card-foreground shadow-cta sm:p-8">
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-highlight px-5 py-1.5 font-display text-xs font-extrabold uppercase text-navy">
            Oferta especial
          </span>
          <ProductCollage className="mb-6 mt-2" />
          <p className="text-center text-sm font-semibold text-muted-foreground">Você recebe:</p>
          <ul className="mt-3 divide-y divide-border">
            {items.map(({ t }) => (
              <li key={t} className="flex gap-3 py-2.5 text-sm">
                <Check className="mt-0.5 size-5 shrink-0 text-down" aria-hidden />
                {t}
              </li>
            ))}
            {bonuses.map((b) => (
              <li key={b.n} className="flex gap-3 py-2.5 text-sm font-medium">
                <Gift className="mt-0.5 size-5 shrink-0 text-amber-500" aria-hidden />
                Bônus #{b.n} — {b.t}
              </li>
            ))}
          </ul>
          <div className="mt-6 text-center">
            {SHOW_OLD_PRICE && (
              <p className="text-sm font-semibold text-muted-foreground">
                De <s>{brl2(OLD_PRICE)}</s> por
              </p>
            )}
            <p className="font-display text-6xl font-extrabold text-down">{brl2(price)}</p>
            <p className="mt-1 text-sm font-bold text-down">
              à vista {INSTALLMENTS_TEXT ? `· ${INSTALLMENTS_TEXT}` : ""}
            </p>
            {VAGAS_RESTANTES !== null && (
              <div className="mt-3">
                <p className="text-sm font-bold text-red-600">
                  Restam {VAGAS_RESTANTES} licenças nesta condição
                </p>
                <div className="mx-auto mt-1 h-2 w-48 overflow-hidden rounded-full bg-surface">
                  <div className="h-full w-4/5 rounded-full bg-red-500" />
                </div>
              </div>
            )}
          </div>
          <div className="mt-6">
            <CtaButton label="Quero aproveitar a oferta" location="offer" className="sm:w-full" />
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="size-3.5" aria-hidden />
            Compra 100% segura
          </p>
          <p className="mt-4 border-t border-border pt-4 text-center text-xs font-semibold text-muted-foreground">
            Pagamento seguro · Acesso imediato · Download imediato · Excel e Google Sheets
          </p>
        </div>
        {active && (
          <p className="mt-6 flex items-start justify-center gap-2 rounded-xl border border-white/15 bg-white/5 p-4 text-left text-sm text-white/85">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden />
            Oferta de lançamento por tempo limitado, válida até {end}.
          </p>
        )}
      </div>
    </Section>
  );
}
