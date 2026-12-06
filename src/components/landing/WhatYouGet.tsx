import { BadgeCheck, FileSpreadsheet, FileText, Globe, BookOpen } from "lucide-react";
import { CtaButton, Section, SectionTitle } from "./CtaButton";

const items = [
  { Icon: FileSpreadsheet, t: "Planilha Calculadora IBS e CBS (Excel)", d: "Escolha o regime (MEI, Simples, Presumido, Real ou autônomo) e o setor entre 13 pré-configurados, informe faturamento e compras com crédito e veja a carga hoje e em cada ano de 2026 a 2033, com débito, crédito, IBS e CBS separados e gráfico.", extra: ["Quatro cenários de alíquota: oficial vigente, teto de 26,5%, conservador de 27,91% e personalizado", "Parâmetros editáveis e memória de cálculo", "Módulo A: mix de produtos e serviços com tratamentos diferentes", "Módulo B: efeito de comprar de fornecedores do Simples", "Módulo C: ICMS-ST"] },
  { Icon: Globe, t: "Calculadora online", d: "A mesma lógica no navegador e no celular, com código de acesso, simulações salvas no seu aparelho, comparação entre simulações e exportação em PDF." },
  { Icon: FileText, t: "Manual Simplificado IBS e CBS (PDF)", d: "O essencial da reforma em linguagem de dono de empresa." },
  { Icon: BookOpen, t: "Guia Passo a Passo (PDF)", d: "Como preencher, três casos resolvidos e as 10 perguntas para levar ao contador." },
];
const seals = ["Cobre 2026 a 2033", "MEI, Simples, Presumido e Real", "Cenários oficiais e editáveis", "Cálculo transparente", "Excel, navegador e celular"];

export function WhatYouGet() {
  return (
    <Section>
      <SectionTitle title="Tudo o que você precisa, em um só kit" />
      <div className="grid gap-5 md:grid-cols-2">
        {items.map(({ Icon, t, d, extra }) => (
          <article key={t} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <span className="grid size-12 place-items-center rounded-xl bg-navy text-navy-foreground"><Icon className="size-6" aria-hidden /></span>
            <h3 className="mt-4 text-lg font-bold">{t}</h3>
            <p className="mt-2 text-muted-foreground">{d}</p>
            {extra && <ul className="mt-3 space-y-1.5 text-sm">{extra.map((e) => <li key={e} className="flex gap-2"><BadgeCheck className="mt-0.5 size-4 shrink-0 text-down" aria-hidden />{e}</li>)}</ul>}
          </article>
        ))}
      </div>
      <ul className="mt-8 flex flex-wrap justify-center gap-2">
        {seals.map((s) => <li key={s} className="rounded-full border border-highlight bg-highlight/15 px-3 py-1.5 text-sm font-semibold">{s}</li>)}
      </ul>
      <div className="mt-8 text-center"><CtaButton label="QUERO O KIT COMPLETO" location="what-you-get" /></div>
    </Section>
  );
}
