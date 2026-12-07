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
      <p className="px-3 py-1.5 text-center font-mono text-sm font-extrabold tabular-nums tracking-wider">
        {expired ? "Última chance de comprar! 00:00" : `${pad(minutes)}:${pad(seconds)}`}
      </p>
    </div>
  );
}
