import { Timer } from "lucide-react";
import { OLD_PRICE, PROMO_END_ISO, SHOW_COUNTDOWN, SHOW_OLD_PRICE, brl, brl2 } from "@/config/offer";
import { pad, useCountdown } from "@/hooks/useCountdown";
import { useOfferPrice } from "@/hooks/useOffer";
export function TopBar() {
  const r = useCountdown(PROMO_END_ISO);
  const price = useOfferPrice();
  const active = !r || r.total > 0;
  return <div className="top-offer sticky top-0 z-40 bg-highlight text-highlight-foreground">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-3 py-2 text-center text-xs font-semibold sm:text-sm">
      <span>{active ? "Oferta de lançamento" : "Kit completo"} {SHOW_OLD_PRICE && <s className="opacity-60">{brl(OLD_PRICE)}</s>} <strong>{brl2(price)}</strong></span>
      {SHOW_COUNTDOWN && active && <span className="inline-flex items-center gap-1.5 rounded bg-navy/10 px-2 py-1 font-mono" aria-label="Tempo restante da oferta"><Timer className="size-3.5" aria-hidden />{r ? `${r.days}d ${pad(r.hours)}:${pad(r.minutes)}:${pad(r.seconds)}` : "até 31/12/2026"}</span>}
      <span className="hidden text-xs opacity-75 sm:inline">Pagamento único. Sem mensalidade.</span>
    </div>
  </div>;
}
