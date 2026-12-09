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
      title="Leve o Combo PRO por R$ 37 e complete o seu kit"
      subtitle="O kit mostra o impacto da reforma no seu imposto. O Combo PRO ajuda a classificar os seus itens, organizar a adequação da empresa e comparar produto por produto."
      benefits={[
        "Classificação Tributária: pesquise o seu produto ou serviço e veja o tratamento, a base legal e o que provar.",
        "Checklist de Adequação: 54 ações em 9 áreas, com prazo sugerido e painel de progresso.",
        "Comparador Tributário: compare até 40 produtos e serviços e veja o antes e o depois de cada um.",
      ]}
      price={UPSELL_PRICES.combo}
      oldPrice={UPSELL_SEPARATE_TOTAL}
      acceptLabel="Sim, quero o Combo PRO por R$ 37"
      declineLabel="Não, obrigado. Quero ir para o meu acesso"
      acceptUrl={UPSELL_COMBO_URL}
      declineTo="/obrigado"
      notice="Conteúdo educativo, sem caráter de consultoria. Não substitui a orientação do seu contador."
    />
  );
}
