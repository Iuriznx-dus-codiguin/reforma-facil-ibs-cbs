import { Scale } from "lucide-react";
import { Section } from "./CtaButton";

export function Credibility() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <Scale className="mx-auto size-10 text-navy" aria-hidden />
        <h2 className="mt-4 text-2xl font-extrabold sm:text-4xl">Construída sobre a lei, não sobre achismo</h2>
        <p className="mt-5 text-left leading-relaxed text-muted-foreground sm:text-center">O motor de cálculo segue a Emenda Constitucional 132/2023, a Lei Complementar 214/2025 e a Lei Complementar 227/2026, aplica a cobrança por fora, créditos, reduções por produto e as tabelas do Simples. As planilhas foram conferidas contra um motor de cálculo independente em dezenas de cenários. Os cenários de alíquota usam o cálculo do TCU de 28/10/2026 (CBS de 11,3% em 2027, válido se o Senado não fixar outro valor até 22/12/2026), o teto de 26,5% e a estimativa conservadora do CGIBS de 27,91%. Tudo editável e explicado.</p>
        <p className="mt-6 text-sm font-semibold tracking-wide">LC 214/2025 · LC 227/2026 · EC 132/2023 · TCU · CGIBS · Receita Federal</p>
      </div>
    </Section>
  );
}
