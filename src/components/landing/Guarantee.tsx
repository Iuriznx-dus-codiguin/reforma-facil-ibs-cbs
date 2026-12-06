import { GUARANTEE_DAYS } from "@/config/offer";
import { Section } from "./CtaButton";

export function Guarantee() {
  return (
    <Section tone="surface">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <div className="grid size-32 shrink-0 place-items-center rounded-full border-4 border-dashed border-highlight bg-highlight/20" aria-hidden>
          <div className="text-center font-display"><span className="block text-4xl font-extrabold leading-none">{GUARANTEE_DAYS}</span><span className="text-sm font-bold">dias</span></div>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold">Garantia incondicional de {GUARANTEE_DAYS} dias</h2>
          <p className="mt-3 text-muted-foreground">Compre, use e veja se faz sentido. Se em até {GUARANTEE_DAYS} dias achar que não é para você, devolvemos 100% do valor pelo próprio checkout, sem perguntas.</p>
        </div>
      </div>
    </Section>
  );
}
