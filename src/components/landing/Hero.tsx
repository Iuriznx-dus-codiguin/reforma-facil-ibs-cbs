import { CalendarCheck, Check } from "lucide-react";
import { LAUNCH_ANCHOR_PRICE, LAUNCH_PRICE, SALES_COUNT, SHOW_OLD_PRICE, UPDATED_AT, GUARANTEE_DAYS, brl, brl2 } from "@/config/offer";
import { CalculatorMockup } from "./CalculatorMockup";
import { CtaButton } from "./CtaButton";

export function Hero() {
  const chips = ["Pagamento único", "Acesso imediato por e-mail", `${GUARANTEE_DAYS} dias de garantia`];
  return (
    <header id="hero" className="bg-surface px-4 pb-16 pt-8 sm:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-highlight/50 bg-highlight/15 px-3 py-1 text-xs font-semibold">
            <CalendarCheck className="size-4" aria-hidden /> Atualizado com a legislação em {UPDATED_AT}
          </p>
          <h1 className="mt-4 text-[1.7rem] font-extrabold leading-[1.15] sm:text-5xl">
            Em 2027 o PIS e a Cofins dão lugar à CBS. Descubra em 2 minutos se a sua empresa vai pagar <span className="text-up">mais</span> ou <span className="text-down">menos</span> imposto
          </h1>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            A Calculadora Reforma Fácil simula IBS e CBS de 2026 a 2033 para MEI, Simples Nacional, Lucro Presumido e Lucro Real, com créditos, transição ano a ano e cenários oficiais de alíquota. Em planilha Excel e em calculadora online, por um pagamento único.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {chips.map((c) => (
              <li key={c} className="inline-flex items-center gap-1 rounded-full bg-background px-3 py-1 text-sm font-medium shadow-soft"><Check className="size-4 text-down" aria-hidden />{c}</li>
            ))}
          </ul>
          <p className="mt-6 font-display text-lg">
            {SHOW_OLD_PRICE && <>de <s className="text-muted-foreground">{brl(LAUNCH_ANCHOR_PRICE)}</s> por </>}
            <strong className="text-3xl font-extrabold text-down">{brl2(LAUNCH_PRICE)}</strong>
          </p>
          <div className="mt-4"><CtaButton label={`QUERO MEU KIT POR ${brl(LAUNCH_PRICE)}`} location="hero" /></div>
          <p className="mt-3 text-sm text-muted-foreground">Compra segura · Pix ou cartão · Sem mensalidade</p>
          {SALES_COUNT !== null && <p className="mt-2 text-sm font-semibold">+{SALES_COUNT.toLocaleString("pt-BR")} empresas já simularam</p>}
        </div>
        <CalculatorMockup />
      </div>
    </header>
  );
}
