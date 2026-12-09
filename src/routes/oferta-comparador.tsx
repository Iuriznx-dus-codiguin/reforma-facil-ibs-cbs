import { createFileRoute } from "@tanstack/react-router";
import { Upsell } from "@/components/landing/Upsell";
import { UPSELL_COMPARADOR_URL, UPSELL_PRICES } from "@/config/offer";

export const Route = createFileRoute("/oferta-comparador")({
  head: () => ({
    meta: [
      { title: "Oferta exclusiva — Comparador Tributário" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Upsell
      title="Descubra quais produtos e serviços mais pesam depois da reforma"
      subtitle="Nem todo item muda igual. Liste os seus produtos e serviços e veja o antes e o depois de cada um."
      benefits={[
        "Informe preço, custo com crédito, quantidade por mês e tratamento de cada item, até 40 itens.",
        "Veja a variação por unidade e por mês e os 10 itens que mais aumentam e os 10 que mais reduzem a sua carga.",
        "Use o resultado para decidir onde rever preço e margem antes de 2027.",
      ]}
      price={UPSELL_PRICES.comparador}
      acceptLabel="Sim, quero o Comparador por R$ 14,90"
      declineLabel="Não, obrigado. Quero ir para o meu acesso"
      acceptUrl={UPSELL_COMPARADOR_URL}
      declineTo="/obrigado"
      notice="Simulação educativa baseada em premissas editáveis. Confirme o enquadramento de cada item com o seu contador."
    />
  );
}
