import { ShieldCheck } from "lucide-react";
import { GUARANTEE_DAYS } from "@/config/offer";
import { CtaButton, Section } from "./CtaButton";

export function Guarantee() {
  return (
    <Section tone="white">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-down">
          Compra 100% sem riscos
        </p>
        <div
          className="relative mx-auto mt-6 grid size-40 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-600 p-1.5 shadow-soft"
          aria-hidden
        >
          <div className="grid size-full place-items-center rounded-full border-2 border-dashed border-white/70 bg-gradient-to-br from-gold to-amber-500 text-navy">
            <div className="font-display leading-none">
              <span className="block text-5xl font-extrabold">{GUARANTEE_DAYS}</span>
              <span className="text-sm font-extrabold uppercase">dias de garantia</span>
            </div>
          </div>
          <ShieldCheck className="absolute -bottom-2 -right-1 size-10 rounded-full bg-down p-2 text-white" />
        </div>
        <h2 className="mt-8 text-2xl font-extrabold sm:text-3xl">
          Garantia incondicional de {GUARANTEE_DAYS} dias
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
          Use a calculadora e os materiais. Se em até {GUARANTEE_DAYS} dias achar que não é para
          você, devolvemos 100% do valor pelo próprio checkout. Sem perguntas.
        </p>
        <div className="mt-8">
          <CtaButton label="Quero testar sem riscos" location="guarantee" />
        </div>
      </div>
    </Section>
  );
}
