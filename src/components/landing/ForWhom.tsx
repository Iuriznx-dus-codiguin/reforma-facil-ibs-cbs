import { Section, SectionTitle } from "./CtaButton";
import { cn } from "@/lib/utils";

const cards = [
  "Quer saber, na prática, quanto os impostos vão mudar com a Reforma.",
  "Quer comparar quanto se paga hoje com o novo modelo de IBS e CBS.",
  "Quer os números na mão para tomar decisões com mais segurança.",
];

export function ForWhom() {
  return (
    <Section>
      <SectionTitle title={<>O Kit Completo da Reforma Tributária é para quem:</>} />
      <ol className="grid gap-4 md:grid-cols-3">
        {cards.map((c, i) => (
          <li
            key={c}
            className={cn(
              "rounded-2xl border p-6 shadow-soft",
              i === 1
                ? "border-navy bg-navy text-navy-foreground md:-translate-y-2"
                : "border-border bg-card",
            )}
          >
            <span
              className={cn(
                "inline-grid size-9 place-items-center rounded-lg font-display text-sm font-extrabold",
                i === 1 ? "bg-highlight text-navy" : "bg-surface",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="mt-4 font-display text-lg font-bold leading-snug">{c}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
