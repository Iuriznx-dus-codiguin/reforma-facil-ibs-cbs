import { createFileRoute } from "@tanstack/react-router";
import { Upsell } from "@/components/landing/Upsell";
import { UPSELL_CLASSIFICACAO_URL, UPSELL_PRICES } from "@/config/offer";

export const Route = createFileRoute("/oferta-classificacao")({
  head: () => ({
    meta: [
      { title: "Oferta exclusiva — Classificação Tributária IBS e CBS" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Upsell
      title="Em que alíquota o seu produto ou serviço se enquadra?"
      subtitle="26 grupos de produtos e serviços, com o tratamento, a base legal, o que provar para ter o benefício e os alertas."
      benefits={[
        "Pesquise por palavra do dia a dia (arroz, consultoria, software, remédio) e encontre o grupo.",
        "Veja a redução aplicável (zero, 30%, 40%, 50%, 60%, 70% ou padrão) e se o crédito é mantido.",
        "Leve o resultado para a calculadora e simule o efeito no seu faturamento.",
      ]}
      price={UPSELL_PRICES.classificacao}
      acceptLabel="Sim, quero a Classificação por R$ 26"
      declineLabel="Não, obrigado. Prefiro seguir sem ela"
      acceptUrl={UPSELL_CLASSIFICACAO_URL}
      declineTo="/oferta-checklist"
      notice="O enquadramento final depende do NCM, do NBS e da regulamentação; confirme com o seu contador."
    />
  );
}
