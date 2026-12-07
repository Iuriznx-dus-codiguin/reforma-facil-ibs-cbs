import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Download, MessageCircle, Calculator } from "lucide-react";
import { useEffect } from "react";
import { APP_URL, BRAND_NAME, SPREADSHEET_URL, SUPPORT_EMAIL, WHATSAPP_URL } from "@/config/offer";
import { trackPurchase, useTracking } from "@/hooks/useTracking";

export const Route = createFileRoute("/obrigado")({
  head: () => ({
    meta: [
      { title: "Pagamento aprovado — acesso a caminho" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Thanks,
});

const btn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-extrabold shadow-soft";

function Thanks() {
  useTracking();
  useEffect(() => {
    trackPurchase();
  }, []);
  return (
    <main className="min-h-screen bg-navy-deep px-4 py-14 text-navy-foreground">
      <div className="mx-auto max-w-xl text-center">
        <CheckCircle2 className="mx-auto size-16 text-down" aria-hidden />
        <p className="mt-4 font-display text-sm font-extrabold uppercase tracking-[0.2em] text-highlight">
          {BRAND_NAME}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Pagamento aprovado! Seu acesso está a caminho
        </h1>
        <p className="mt-4 text-white/85">
          Enviamos um e-mail com os arquivos do kit e o código de acesso da calculadora online. A
          mensagem chega em até 5 minutos e, às vezes, cai no spam ou em Promoções.
          {SUPPORT_EMAIL ? ` Se não chegar, escreva para ${SUPPORT_EMAIL}.` : ""}
        </p>
        <div className="mt-8 flex flex-col items-center gap-3">
          {APP_URL && (
            <a href={APP_URL} className={`${btn} w-full bg-cta text-cta-foreground sm:w-auto`}>
              <Calculator className="size-5" aria-hidden />
              Acessar a calculadora online
            </a>
          )}
          {SPREADSHEET_URL && (
            <a href={SPREADSHEET_URL} className={`${btn} w-full bg-white text-navy sm:w-auto`}>
              <Download className="size-5" aria-hidden />
              Baixar a planilha
            </a>
          )}
          {WHATSAPP_URL && (
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} w-full border border-white/30 sm:w-auto`}
            >
              <MessageCircle className="size-5" aria-hidden />
              Falar com o suporte
            </a>
          )}
        </div>
        <ol className="mx-auto mt-10 max-w-md space-y-2 text-left text-sm text-white/85">
          <li>1. Abra o Guia Passo a Passo.</li>
          <li>2. Rode a calculadora com os números dos últimos 12 meses.</li>
          <li>3. Salve a simulação e leve ao seu contador.</li>
        </ol>
        <p className="mt-10 text-xs text-white/60">
          Conteúdo educativo. Não substitui a orientação de um contador.
        </p>
      </div>
    </main>
  );
}
