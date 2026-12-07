import { CtaButton, Section, SectionTitle } from "./CtaButton";
import { MiniSheet } from "./Mockups";

const cards = [
  {
    t: "100% editável",
    d: "Preencha a calculadora com os seus números, sem conhecimento técnico.",
    v: "grid" as const,
  },
  {
    t: "Resultado automático",
    d: "Veja o impacto do IBS e da CBS na hora, sem fórmulas.",
    v: "bars" as const,
  },
  {
    t: "Excel e online",
    d: "Planilha no Excel e no Google Sheets, mais calculadora no navegador e no celular.",
    v: "price" as const,
  },
  {
    t: "Organizado por regime",
    d: "MEI, Simples, Presumido e Real em abas claras.",
    v: "regimes" as const,
  },
];

export function NumbersOnScreen() {
  return (
    <Section>
      <SectionTitle
        title={
          <>
            Veja como a Reforma Tributária fica mais fácil quando você tem{" "}
            <span className="text-down">os números na tela</span>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <article key={c.t} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <MiniSheet variant={c.v} className="mb-4" />
            <h3 className="font-display text-lg font-bold">{c.t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 text-center">
        <CtaButton label="Quero o resultado agora" location="numbers" />
      </div>
    </Section>
  );
}
