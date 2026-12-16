import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND_NAME, SUPPORT_EMAIL, UPDATED_AT } from "@/config/offer";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: `Política de privacidade — ${BRAND_NAME}` },
      {
        name: "description",
        content: "Como tratamos dados pessoais, cookies e medição de campanhas.",
      },
    ],
  }),
  component: Privacy,
});

const blocks: [string, string][] = [
  [
    "Quais dados tratamos",
    "Nesta página não pedimos cadastro. Os dados do pedido (nome, e-mail, pagamento) são coletados e tratados pela plataforma de checkout, que é responsável por eles. Usamos o e-mail para enviar a entrega do produto e o suporte.",
  ],
  [
    "Cookies e medição",
    "Podemos usar o Pixel da Meta e o Google Analytics para medir visitas e conversões, incluindo parâmetros de campanha (UTM) guardados no seu navegador durante a visita. A Meta também pode receber eventos de início de checkout pelo servidor, com identificador do evento, endereço da página sem parâmetros, IP, navegador e cookies da Meta quando permitidos, para medir anúncios e evitar contagens duplicadas. Não enviamos dados do pedido por esse caminho. Recusas e o sinal de privacidade do navegador bloqueiam o envio; onde é exigida autorização e não há uma escolha, não enviamos. Você pode retirar a autorização pelo canal de suporte ou bloquear o rastreamento no navegador.",
  ],
  [
    "A calculadora online",
    "A calculadora não usa banco de dados: as simulações ficam salvas apenas no seu navegador (armazenamento local) e não são enviadas a nós.",
  ],
  [
    "Seus direitos (LGPD)",
    `Você pode pedir acesso, correção ou exclusão dos seus dados${SUPPORT_EMAIL ? ` pelo e-mail ${SUPPORT_EMAIL}` : " pelo canal de suporte"}.`,
  ],
];

function Privacy() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14">
      <Link to="/" className="text-sm underline underline-offset-4">
        ← Voltar
      </Link>
      <h1 className="mt-6 text-3xl font-extrabold">Política de privacidade</h1>
      <p className="mt-2 text-sm text-muted-foreground">Atualizado em {UPDATED_AT}</p>
      {blocks.map(([h, t]) => (
        <section key={h} className="mt-8">
          <h2 className="text-xl font-bold">{h}</h2>
          <p className="mt-2 text-muted-foreground">{t}</p>
        </section>
      ))}
    </main>
  );
}
