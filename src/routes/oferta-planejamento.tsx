import { createFileRoute } from "@tanstack/react-router";
import { Upsell } from "@/components/landing/Upsell";
import { UPSELL_PLANEJAMENTO_URL, UPSELL_PRICES } from "@/config/offer";

export const Route = createFileRoute("/oferta-planejamento")({
  head: () => ({
    meta: [
      { title: "Oferta exclusiva — Simulador de Planejamento Tributário" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Upsell
      title="Simples, Presumido, Real ou MEI: qual fica mais barato no novo cenário?"
      subtitle="A reforma muda a conta de cada regime. Compare os cinco caminhos com os seus números, hoje e no ano que escolher."
      benefits={[
        "Ranking do regime de menor carga, com a diferença em reais e em %.",
        "Fator R: veja quanto de folha é preciso para chegar ao Anexo III e se compensa.",
        "Encargos sobre a folha incluídos onde se aplicam (Presumido, Real e Anexo IV).",
      ]}
      price={UPSELL_PRICES.planejamento}
      acceptLabel="Sim, quero o Planejamento por R$ 12"
      declineLabel="Não, obrigado. Prefiro seguir sem ele"
      acceptUrl={UPSELL_PLANEJAMENTO_URL}
      declineTo="/oferta-classificacao"
      notice="Mudança de regime exige análise do contador; use o resultado como ponto de partida para a conversa."
    />
  );
}
