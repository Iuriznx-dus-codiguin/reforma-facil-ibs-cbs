import { Mail, SlidersHorizontal, LineChart } from "lucide-react";
import { Section, SectionTitle } from "./CtaButton";

const steps = [
  { Icon: Mail, t: "1. Compre e receba por e-mail em instantes" },
  { Icon: SlidersHorizontal, t: "2. Informe regime, setor, faturamento e compras em 2 minutos" },
  { Icon: LineChart, t: "3. Veja o impacto ano a ano e decida com números" },
];

export function HowItWorks() {
  return (
    <Section id="como-funciona">
      <SectionTitle title="Como funciona" />
      <ol className="grid gap-5 md:grid-cols-3">
        {steps.map(({ Icon, t }) => (
          <li key={t} className="rounded-2xl bg-surface p-6 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-navy text-navy-foreground"><Icon className="size-6" aria-hidden /></span>
            <p className="mt-4 font-display text-lg font-bold">{t}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
