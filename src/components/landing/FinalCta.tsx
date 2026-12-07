import { INSTALLMENTS_TEXT, OLD_PRICE, SHOW_COUNTDOWN, SHOW_OLD_PRICE, brl2 } from "@/config/offer";
import { useOfferPrice } from "@/hooks/useOffer";
import { Countdown, useUrgency } from "./Countdown";
import { CtaButton, Hl, Section } from "./CtaButton";

export function FinalCta() {
  const price = useOfferPrice();
  const { active } = useUrgency();
  return (
    <Section tone="deep">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
          A reforma já começou. <Hl>Descubra o seu número hoje.</Hl>
        </h2>
        {SHOW_COUNTDOWN && active && (
          <div className="mt-8">
            <Countdown light />
          </div>
        )}
        <p className="mt-8 text-base text-white/85">
          {SHOW_OLD_PRICE && (
            <>
              De <s>{brl2(OLD_PRICE)}</s> por{" "}
            </>
          )}
          <strong className="font-display text-3xl font-extrabold text-highlight">
            {brl2(price)}
          </strong>
          {INSTALLMENTS_TEXT && <span className="block text-sm">{INSTALLMENTS_TEXT}</span>}
        </p>
        <div className="mt-6">
          <CtaButton label="Quero meu acesso agora" location="final" />
        </div>
      </div>
    </Section>
  );
}
