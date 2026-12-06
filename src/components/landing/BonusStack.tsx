import { Gift, Map, Calculator, Brain } from "lucide-react";
import { SHOW_REFERENCE_VALUES, brl } from "@/config/offer";
import { Section, SectionTitle } from "./CtaButton";

export const bonuses = [
  { Icon: Map, t: "Mapa de CNAEs por Segmento (Excel)", d: "Mostra em qual grupo de tratamento a sua atividade tende a cair.", v: 27 },
  { Icon: Calculator, t: "Formador de Preços Pós-Reforma (Excel)", d: "Calcula o preço que mantém a sua margem com CBS e IBS, ano a ano.", v: 27 },
  { Icon: Brain, t: "Mapa Mental da Reforma (PDF)", d: "Uma página para colar na parede com tudo o que muda e quando.", v: 9 },
];

export function BonusStack() {
  return (
    <Section tone="surface">
      <SectionTitle title="E ainda leva três bônus" />
      <div className="grid gap-5 md:grid-cols-3">
        {bonuses.map(({ Icon, t, d, v }) => (
          <article key={t} className="relative rounded-2xl bg-card p-6 pt-8 shadow-soft">
            <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-highlight px-3 py-1 text-xs font-extrabold text-highlight-foreground"><Gift className="size-3.5" aria-hidden />BÔNUS</span>
            <Icon className="size-8 text-navy" aria-hidden />
            <h3 className="mt-3 text-lg font-bold">{t}</h3>
            <p className="mt-2 text-muted-foreground">{d}</p>
            {SHOW_REFERENCE_VALUES && <p className="mt-4 text-sm text-muted-foreground">Valor de referência: <span className="font-semibold">{brl(v)}</span></p>}
          </article>
        ))}
      </div>
    </Section>
  );
}
