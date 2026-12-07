import { Download, KeyRound, LineChart, Mail } from "lucide-react";
import { Section, SectionTitle } from "./CtaButton";

const steps = [
  { Icon: Mail, t: "Compre", d: "Pagamento seguro, em pagamento único." },
  { Icon: Download, t: "Receba por e-mail", d: "Planilhas, guias e bônus chegam em instantes." },
  {
    Icon: KeyRound,
    t: "Acesse a calculadora",
    d: "Use o código de acesso enviado no mesmo e-mail.",
  },
  {
    Icon: LineChart,
    t: "Veja seu número",
    d: "Informe regime, setor e faturamento e compare ano a ano.",
  },
];

export function HowItWorks() {
  return (
    <Section id="como-funciona" tone="surface">
      <SectionTitle
        title={
          <>
            Como é o <span className="text-down">acesso</span>
          </>
        }
        subtitle="Em poucos minutos você já está usando."
      />
      <ol className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ Icon, t, d }, i) => (
          <li key={t} className="rounded-2xl bg-card p-6 text-center shadow-soft">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-navy text-highlight">
              <Icon className="size-6" aria-hidden />
            </span>
            <p className="mt-3 font-display text-xs font-extrabold text-down">PASSO {i + 1}</p>
            <h3 className="mt-1 font-display text-lg font-bold">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
