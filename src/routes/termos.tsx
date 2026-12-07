import { createFileRoute, Link } from "@tanstack/react-router";
import { BRAND_NAME, GUARANTEE_DAYS, SUPPORT_EMAIL, UPDATED_AT } from "@/config/offer";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: `Termos de uso — ${BRAND_NAME}` },
      {
        name: "description",
        content: "Termos de uso, natureza educativa do conteúdo, garantia e atualizações.",
      },
    ],
  }),
  component: Terms,
});

const blocks: [string, string][] = [
  [
    "Natureza do conteúdo",
    "A calculadora, as planilhas, os guias e os bônus são materiais educativos e simulações. Não constituem consultoria jurídica, contábil ou tributária e não substituem a orientação de um contador.",
  ],
  [
    "Resultados são estimativas",
    "Os números dependem das informações que você preenche e de premissas sobre a legislação (EC 132/2023, LC 214/2025 e LC 227/2026), que ainda pode ser regulamentada ou alterada. Não prometemos economia, redução de imposto ou resultado específico.",
  ],
  [
    "Parâmetros e atualizações",
    `O produto traz os parâmetros da legislação considerada até ${UPDATED_AT}. Quem adquire o Acesso Vitalício recebe as novas versões dos parâmetros e cenários enquanto o produto existir. "Vitalício" refere-se ao tempo de vida do produto, e não a uma obrigação de manutenção por prazo indeterminado.`,
  ],
  [
    "Sem vínculo com órgãos públicos",
    "Não temos vínculo com a Receita Federal, o Comitê Gestor do IBS, o Senado ou qualquer órgão do governo.",
  ],
  [
    "Garantia",
    `Você pode pedir a devolução integral em até ${GUARANTEE_DAYS} dias após a compra, pelo próprio checkout${SUPPORT_EMAIL ? ` ou pelo e-mail ${SUPPORT_EMAIL}` : ""}.`,
  ],
  [
    "Uso do material",
    "O acesso é pessoal. É proibido revender, redistribuir ou compartilhar publicamente os arquivos e o código de acesso.",
  ],
];

function Terms() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14">
      <Link to="/" className="text-sm underline underline-offset-4">
        ← Voltar
      </Link>
      <h1 className="mt-6 text-3xl font-extrabold">Termos de uso</h1>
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
