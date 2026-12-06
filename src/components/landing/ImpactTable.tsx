import { ArrowDownRight, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { CtaButton, Section, SectionTitle } from "./CtaButton";

type Eff = "up" | "down" | "small" | "same";
const rows: { p: string; r: string; c: string; h: string; f: string; e: Eff }[] = [
  { p: "Consultoria e serviços", r: "Presumido", c: "20%", h: "17,5%", f: "25,6%", e: "up" },
  { p: "Software e SaaS", r: "Presumido", c: "23%", h: "15,5%", f: "25,0%", e: "up" },
  { p: "Advocacia ou contabilidade", r: "Presumido", c: "13%", h: "17,5%", f: "21,8%", e: "up" },
  { p: "Clínica e saúde", r: "Presumido", c: "20%", h: "15,5%", f: "14,3%", e: "small" },
  { p: "Loja de varejo", r: "Presumido", c: "65%", h: "13,1%", f: "9,6%", e: "down" },
  { p: "Indústria", r: "Lucro Real, IPI 5%, margem 10%", c: "55%", h: "21,9%", f: "11,8%", e: "down" },
  { p: "Restaurante", r: "Presumido", c: "43%", h: "17,6%", f: "7,0%", e: "down" },
  { p: "Agronegócio", r: "Presumido", c: "40%", h: "14,3%", f: "3,5%", e: "down" },
  { p: "Serviços no Simples", r: "Anexo III, R$ 50 mil/mês", c: "dentro do DAS", h: "10,6%", f: "10,6%", e: "same" },
];
const eff: Record<Eff, { label: string; cls: string; Icon: typeof ArrowRight }> = {
  up: { label: "Sobe", cls: "text-up bg-up/10", Icon: ArrowUpRight },
  down: { label: "Desce", cls: "text-down bg-down/10", Icon: ArrowDownRight },
  small: { label: "Desce pouco", cls: "text-down bg-down/10", Icon: ArrowDownRight },
  same: { label: "Fica igual", cls: "text-muted-foreground bg-muted", Icon: ArrowRight },
};

export function ImpactTable() {
  return (
    <Section tone="surface" id="impacto">
      <SectionTitle title="A reforma não é igual para todo mundo. Veja o que a calculadora mostra" subtitle="Exemplos do motor de cálculo com faturamento de R$ 100 mil por mês, cenário oficial vigente, comparando hoje com 2033." />
      <div className="overflow-hidden rounded-2xl bg-card shadow-soft">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Carga tributária hoje e em 2033 por perfil de empresa</caption>
          <thead className="hidden bg-navy text-navy-foreground md:table-header-group">
            <tr>{["Perfil", "Compras com crédito", "Hoje", "2033", "Efeito"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const E = eff[r.e];
              return (
                <tr key={r.p} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 border-b border-border px-4 py-3 last:border-0 md:table-row md:px-0">
                  <th scope="row" className="min-w-0 font-semibold md:px-4 md:py-3">{r.p}<span className="block text-xs font-normal text-muted-foreground">{r.r}</span></th>
                  <td className="row-span-2 self-center md:hidden"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${E.cls}`}><E.Icon className="size-4" aria-hidden />{E.label}</span></td>
                  <td className="text-xs text-muted-foreground md:px-4 md:text-sm"><span className="md:hidden">Compras: </span>{r.c}</td>
                  <td className="col-span-2 mt-1 font-display font-bold md:mt-0 md:hidden">{r.h} <ArrowRight className="inline size-4" aria-label="para" /> <span className={r.e === "up" ? "text-up" : r.e === "same" ? "" : "text-down"}>{r.f}</span></td>
                  <td className="hidden px-4 font-display font-bold md:table-cell">{r.h}</td>
                  <td className={`hidden px-4 font-display font-bold md:table-cell ${r.e === "up" ? "text-up" : r.e === "same" ? "" : "text-down"}`}>{r.f}</td>
                  <td className="hidden px-4 md:table-cell"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${E.cls}`}><E.Icon className="size-4" aria-hidden />{E.label}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-6 flex gap-3 rounded-xl border border-highlight/60 bg-highlight/10 p-4 text-sm">
        <Info className="size-5 shrink-0 text-highlight-foreground" aria-hidden />
        <p>Exemplos ilustrativos com premissas simples (alíquota padrão, créditos integrais, sem ICMS-ST). O seu resultado muda com compras, margem, regime e tratamento dos seus produtos. É exatamente isso que a calculadora faz por você. <strong>Não é aconselhamento tributário.</strong></p>
      </div>
      <div className="mt-8 text-center"><CtaButton label="QUERO SIMULAR MINHA EMPRESA" location="impact" /></div>
    </Section>
  );
}
