import {
  FileSpreadsheet,
  GitCompare,
  Globe,
  Layers,
  Lock,
  Mail,
  Map,
  Scale,
  Smartphone,
  Sliders,
  Zap,
} from "lucide-react";
import { GUARANTEE_DAYS } from "@/config/offer";
import { CtaButton, Hl, Section, SectionTitle } from "./CtaButton";

export const items = [
  {
    Icon: FileSpreadsheet,
    t: "Planilha Calculadora IBS e CBS com resultado automático",
    d: "Preencha as células amarelas e veja a carga hoje e em cada ano até 2033.",
  },
  {
    Icon: GitCompare,
    t: "Comparativo lado a lado: tributação atual vs IBS e CBS (2026 a 2033)",
    d: "O antes e o depois no mesmo lugar, ano a ano, sem trocar de aba.",
  },
  {
    Icon: Globe,
    t: "Calculadora online para navegador e celular",
    d: "A mesma lógica no navegador e no celular, com código de acesso próprio.",
  },
  {
    Icon: Map,
    t: "Mapa de CNAEs por segmento com instruções",
    d: "Descubra em qual grupo de tratamento a sua atividade tende a cair.",
  },
  {
    Icon: Scale,
    t: "Calculadora de créditos e não cumulatividade",
    d: "Veja quanto crédito a sua empresa consegue aproveitar na prática.",
  },
  {
    Icon: Sliders,
    t: "Cenários de alíquota editáveis",
    d: "Oficial vigente, teto de 26,5%, conservador ou o número que você escolher.",
  },
  {
    Icon: Layers,
    t: "Módulos avançados A, B e C (mix de produtos, fornecedores do Simples e ICMS-ST)",
    d: "Para quem tem mais de um tratamento ou compra de regimes diferentes.",
  },
  {
    Icon: Zap,
    t: "Acesso imediato após a compra",
    d: "E-mail com os arquivos e o código de acesso assim que o pagamento confirma.",
  },
];

const delivery = [
  { Icon: Mail, t: "Entrega por e-mail" },
  { Icon: Smartphone, t: "Excel, Google Sheets e navegador" },
  { Icon: Lock, t: `Garantia de ${GUARANTEE_DAYS} dias` },
];

export function WhatYouGet() {
  return (
    <Section tone="navy">
      <SectionTitle
        title={
          <>
            Você terá <Hl>acesso imediato</Hl> ao kit completo
          </>
        }
        subtitle="Assim que o pagamento é confirmado, tudo chega no seu e-mail: os arquivos para baixar e o código de acesso à calculadora online. Pagamento único, sem mensalidade."
        light
      />
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map(({ Icon, t, d }) => (
          <li
            key={t}
            className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-highlight/50 hover:bg-white/10 sm:p-5"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-highlight text-navy">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-base font-bold leading-snug">{t}</span>
              <span className="mt-1 block text-sm leading-relaxed text-navy-foreground/70">{d}</span>
            </span>
          </li>
        ))}
      </ul>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        {delivery.map(({ Icon, t }) => (
          <li key={t} className="flex items-center gap-2 text-sm font-semibold text-navy-foreground/85">
            <Icon className="size-4 shrink-0 text-highlight" aria-hidden />
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <CtaButton label="Garantir oferta especial" location="what-you-get" />
      </div>
    </Section>
  );
}
