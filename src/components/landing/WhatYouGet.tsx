import { FileSpreadsheet, Globe, Layers, Map, Scale, Zap, GitCompare, Sliders } from "lucide-react";
import { CtaButton, Section, SectionTitle, Hl } from "./CtaButton";

export const items = [
  { Icon: FileSpreadsheet, t: "Planilha Calculadora IBS e CBS com resultado automático" },
  { Icon: GitCompare, t: "Comparativo lado a lado: tributação atual vs IBS e CBS (2026 a 2033)" },
  { Icon: Globe, t: "Calculadora online para navegador e celular" },
  { Icon: Map, t: "Mapa de CNAEs por segmento com instruções" },
  { Icon: Scale, t: "Calculadora de créditos e não cumulatividade" },
  { Icon: Sliders, t: "Cenários de alíquota editáveis" },
  {
    Icon: Layers,
    t: "Módulos avançados A, B e C (mix de produtos, fornecedores do Simples e ICMS-ST)",
  },
  { Icon: Zap, t: "Acesso imediato após a compra" },
];

export function WhatYouGet() {
  return (
    <Section tone="navy">
      <SectionTitle
        title={
          <>
            Você terá <Hl>acesso imediato</Hl> ao kit completo:
          </>
        }
      />
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map(({ Icon, t }) => (
          <li
            key={t}
            className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-highlight text-navy">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="text-sm font-semibold sm:text-base">{t}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <CtaButton label="Garantir oferta especial" location="what-you-get" />
      </div>
    </Section>
  );
}
