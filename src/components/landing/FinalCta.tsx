import { SHOW_COUNTDOWN } from "@/config/offer";
import { Countdown } from "./Countdown";
import { CtaButton, Section } from "./CtaButton";

export function FinalCta() {
  return (
    <Section tone="navy">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">A reforma já começou. Descubra o seu número hoje.</h2>
        {SHOW_COUNTDOWN && <div className="mt-8"><Countdown light /></div>}
        <div className="mt-8"><CtaButton label="QUERO MEU ACESSO AGORA" location="final" /></div>
      </div>
    </Section>
  );
}
