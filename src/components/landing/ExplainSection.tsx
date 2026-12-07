import { CtaButton, Section, Hl } from "./CtaButton";
import { MiniSheet } from "./Mockups";

export function ExplainSection() {
  return (
    <Section tone="deep">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">
          A Calculadora Reforma Fácil para entender a <Hl>Reforma Tributária</Hl> sem dor de cabeça
        </h2>
        <div className="mx-auto mt-8 w-full max-w-sm">
          <div className="rounded-t-xl border-4 border-slate-300 bg-navy p-2">
            <MiniSheet variant="grid" className="p-2 text-[10px]" />
          </div>
          <div className="mx-auto h-2.5 w-[110%] -translate-x-[5%] rounded-b-xl bg-slate-300" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-base text-white/85 sm:text-lg">
          Informe o regime, a atividade e a receita e veja na hora o que você paga hoje e o que vai
          pagar com IBS e CBS, com a indicação do melhor caminho.
        </p>
        <p className="mt-4 font-display text-lg font-extrabold text-highlight">
          3 passos. Resultado imediato. Decisão com segurança.
        </p>
        <div className="mt-8">
          <CtaButton label="Quero o resultado agora" location="explain" />
        </div>
      </div>
    </Section>
  );
}
