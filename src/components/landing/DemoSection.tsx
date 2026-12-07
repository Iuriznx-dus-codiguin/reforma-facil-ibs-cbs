import { useState } from "react";
import { Check } from "lucide-react";
import { CalculatorMockup, scenarios, type Scenario } from "./CalculatorMockup";
import { CtaButton, Section, SectionTitle } from "./CtaButton";
import { cn } from "@/lib/utils";

const lines = ["Escolha o regime e o setor", "Informe o faturamento", "Veja o antes e o depois"];

export function DemoSection() {
  const first = scenarios[0] as Scenario;
  const [key, setKey] = useState(first.key);
  const scenario = scenarios.find((s) => s.key === key) ?? first;
  return (
    <Section tone="surface" id="resultado">
      <SectionTitle
        title={
          <>
            Do faturamento ao imposto <span className="text-down">em segundos</span>
          </>
        }
      />
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <div
            role="tablist"
            aria-label="Exemplos"
            className="mx-auto mb-6 flex w-fit rounded-full bg-navy p-1"
          >
            {scenarios.map((s) => (
              <button
                key={s.key}
                role="tab"
                aria-selected={s.key === key}
                onClick={() => setKey(s.key)}
                className={cn(
                  "min-h-11 rounded-full px-6 text-sm font-bold transition",
                  s.key === key ? "bg-highlight text-navy" : "text-white/80 hover:text-white",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          <CalculatorMockup scenario={scenario} />
        </div>
        <div>
          <ul className="space-y-4">
            {lines.map((l) => (
              <li key={l} className="flex items-center gap-3 font-display text-lg font-bold">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-highlight">
                  <Check className="size-4" aria-hidden />
                </span>
                {l}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <CtaButton label="Quero o resultado agora" location="demo" />
          </div>
        </div>
      </div>
    </Section>
  );
}
