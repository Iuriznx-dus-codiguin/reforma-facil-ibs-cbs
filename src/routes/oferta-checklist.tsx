import { createFileRoute } from "@tanstack/react-router";
import { Upsell } from "@/components/landing/Upsell";
import { UPSELL_CHECKLIST_URL, UPSELL_PRICES } from "@/config/offer";

export const Route = createFileRoute("/oferta-checklist")({
  head: () => ({
    meta: [
      { title: "Oferta exclusiva — Checklist de Adequação" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Upsell
      title="Saiba exatamente o que revisar na sua empresa, com prazo e responsável"
      subtitle="54 ações práticas em 9 áreas, com prazo sugerido e painel de progresso, para adequar a empresa ao IBS e à CBS sem esquecer nada."
      benefits={[
        "Cadastros, notas fiscais, compras, preços, contratos, caixa, contabilidade e equipe: cada ação explica por que importa e quando fazer.",
        "Marque o status, defina o responsável e acompanhe o percentual concluído, por área e no total.",
        "Atualizado com os prazos do Simples Nacional e com o calendário da CBS de 2027.",
      ]}
      price={UPSELL_PRICES.checklist}
      acceptLabel="Sim, quero o Checklist por R$ 9,90"
      declineLabel="Não, obrigado. Prefiro seguir sem ele"
      acceptUrl={UPSELL_CHECKLIST_URL}
      declineTo="/oferta-comparador"
      notice="Conteúdo educativo, sem caráter de consultoria. Não substitui a orientação do seu contador."
    />
  );
}
