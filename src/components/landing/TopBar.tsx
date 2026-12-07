import { Timer } from "lucide-react";
import { SHOW_COUNTDOWN } from "@/config/offer";
import { pad } from "@/hooks/useCountdown";
import { useOfferTimer } from "@/hooks/useOfferTimer";

/** Faixa vermelha fixa no topo, só com o cronômetro. */
export function TopBar() {
  const { minutes, seconds, expired } = useOfferTimer();
  if (!SHOW_COUNTDOWN) return null;
  return (
    <div
      className="sticky top-0 z-40 bg-red-600 text-white"
      role="timer"
      aria-label="Tempo restante da oferta"
    >
      <p className="flex items-center justify-center gap-2 px-3 py-1.5 text-center text-xs font-extrabold uppercase tracking-wide sm:text-sm">
        <Timer className="size-4 shrink-0" aria-hidden />
        {expired ? <>Última chance de comprar!</> : <>Oferta termina em</>}
        <span className="font-mono text-sm tabular-nums tracking-wider sm:text-base">
          {pad(minutes)}:{pad(seconds)}
        </span>
      </p>
    </div>
  );
}
