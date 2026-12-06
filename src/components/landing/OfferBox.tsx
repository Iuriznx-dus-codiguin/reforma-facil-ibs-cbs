import { Check, Gift } from "lucide-react";
import { ENABLE_COMBO_PRO, GUARANTEE_DAYS, OLD_PRICE, PRICE_AFTER_PROMO, PRICE_MAIN, PROMO_END_ISO, SHOW_COUNTDOWN, SHOW_OLD_PRICE, SHOW_REFERENCE_VALUES, VAGAS_RESTANTES, brl } from "@/config/offer";
import { bonuses } from "./BonusStack";
import { Countdown } from "./Countdown";
import { CtaButton, Section } from "./CtaButton";

const main = [
  { t: "Planilha Calculadora IBS e CBS (Excel)", v: 67 },
  { t: "Calculadora online", v: 47 },
  { t: "Manual Simplificado IBS e CBS (PDF)", v: 27 },
  { t: "Guia Passo a Passo (PDF)", v: 17 },
];

export function OfferBox() {
  const all = [...main, ...bonuses.map((b) => ({ t: `Bônus: ${b.t}`, v: b.v }))];
  const total = all.reduce((s, i) => s + i.v, 0);
  const end = new Date(PROMO_END_ISO).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
  return (
    <Section id="oferta">
      <div className="mx-auto max-w-xl rounded-3xl border-4 border-cta bg-card p-6 shadow-cta sm:p-10">
        <h2 className="text-center text-2xl font-extrabold sm:text-3xl">Kit completo Reforma Fácil</h2>
        <ul className="mt-6 space-y-3">
          {all.map((i) => (
            <li key={i.t} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-2 text-sm sm:text-base">
              {i.t.startsWith("Bônus") ? <Gift className="mt-0.5 size-5 text-highlight" aria-hidden /> : <Check className="mt-0.5 size-5 text-down" aria-hidden />}
              <span className="min-w-0">{i.t}</span>
              {SHOW_REFERENCE_VALUES && <span className="text-muted-foreground">{brl(i.v)}</span>}
            </li>
          ))}
        </ul>
        {SHOW_REFERENCE_VALUES && <p className="mt-4 border-t border-border pt-4 text-center text-sm text-muted-foreground">Total em valor de referência: <s>{brl(total)}</s></p>}
        <div className="mt-6 text-center">
          <p className="font-display text-lg">{SHOW_OLD_PRICE && <>De <s className="text-muted-foreground">{brl(OLD_PRICE)}</s> por apenas</>}</p>
          <p className="font-display text-6xl font-extrabold text-down">{brl(PRICE_MAIN)}</p>
          <p className="font-semibold">pagamento único</p>
          <p className="mt-2 text-sm text-muted-foreground">Valor de lançamento até {end}; depois {brl(PRICE_AFTER_PROMO)}</p>
          {VAGAS_RESTANTES !== null && <p className="mt-1 text-sm font-semibold text-up">Restam {VAGAS_RESTANTES} vagas neste valor</p>}
        </div>
        {SHOW_COUNTDOWN && <div className="mt-5"><Countdown /></div>}
        <div className="mt-6"><CtaButton label="QUERO MEU ACESSO AGORA" location="offer" className="sm:w-full" /></div>
        <p className="mt-3 text-center text-sm text-muted-foreground">Acesso imediato · Compra segura · Garantia de {GUARANTEE_DAYS} dias</p>
        {ENABLE_COMBO_PRO && (
          <p className="mt-5 rounded-lg bg-surface p-3 text-xs leading-relaxed text-muted-foreground">
            Na próxima tela você poderá adicionar, se quiser, o Acesso Vitalício com todas as atualizações futuras (R$ 19,90), o Checklist de Adequação à Reforma Tributária (R$ 9,90) e o Comparador Tributário de Produtos e Serviços (R$ 14,90).
          </p>
        )}
      </div>
    </Section>
  );
}
