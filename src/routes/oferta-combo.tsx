import { createFileRoute } from "@tanstack/react-router";
import { Upsell } from "@/components/landing/Upsell";
import { UPSELL_COMBO_URL, UPSELL_PRICES, UPSELL_SEPARATE_TOTAL } from "@/config/offer";

export const Route = createFileRoute("/oferta-combo")({
  head: () => ({
    meta: [
      { title: "Oferta exclusiva — Combo PRO" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Upsell
      title="Leve os três módulos avançados por R$ 47 e economize R$ 17"
      subtitle="O kit mostra o impacto da reforma no seu imposto. O Combo PRO mostra o impacto no seu caixa, no seu regime e na classificação dos seus itens."
      benefits={[
        "Split Payment: veja quanto de capital de giro o recolhimento na liquidação pode tirar da empresa e quanto custa financiar essa diferença.",
        "Planejamento Tributário: compare Simples, Presumido, Real e MEI, com folha, Fator R e ranking do regime mais barato.",
        "Classificação Tributária: pesquise o seu produto ou serviço e veja o tratamento, a base legal e o que provar.",
      ]}
      price={UPSELL_PRICES.combo}
      oldPrice={UPSELL_SEPARATE_TOTAL}
      acceptLabel="Sim, quero o Combo PRO por R$ 47"
      declineLabel="Não, obrigado. Prefiro ver os módulos separados"
      acceptUrl={UPSELL_COMBO_URL}
      declineTo="/oferta-split"
      notice="Conteúdo educativo, sem caráter de consultoria. Não substitui a orientação do seu contador."
    />
  );
}
