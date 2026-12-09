import { createFileRoute } from "@tanstack/react-router";
import { Upsell } from "@/components/landing/Upsell";
import { UPSELL_PRICES, UPSELL_SPLIT_URL } from "@/config/offer";

export const Route = createFileRoute("/oferta-split")({
  head: () => ({
    meta: [
      { title: "Oferta exclusiva — Simulador de Split Payment" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Upsell
      title="Descubra quanto caixa o split payment pode tirar da sua empresa"
      subtitle="Quando o split payment valer, o imposto será separado no momento do pagamento e a empresa pode precisar de mais capital de giro. Veja quanto, antes de acontecer."
      benefits={[
        "Informe como você recebe (Pix, débito, crédito à vista e parcelado, boleto, dinheiro) e o prazo de cada um.",
        "Compare quatro modelos: retenção bruta, líquida de créditos, sem retenção e um modelo personalizado seu.",
        "Veja o custo financeiro por mês e por ano e quanto isso representa do faturamento.",
      ]}
      price={UPSELL_PRICES.split}
      acceptLabel="Sim, quero o Simulador de Split por R$ 26"
      declineLabel="Não, obrigado. Quero continuar sem ele"
      acceptUrl={UPSELL_SPLIT_URL}
      declineTo="/oferta-planejamento"
      notice="O split payment não começa em janeiro de 2027 e ainda não tem data oficial. O simulador serve para planejar o caixa; os parâmetros são hipóteses editáveis."
    />
  );
}
