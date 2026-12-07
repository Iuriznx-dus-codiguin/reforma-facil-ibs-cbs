import { Timer } from "lucide-react";
import { OLD_PRICE, SHOW_COUNTDOWN, SHOW_OLD_PRICE, brl, brl2 } from "@/config/offer";
import { pad } from "@/hooks/useCountdown";
import { useOfferPrice } from "@/hooks/useOffer";
import { useOfferTimer } from "@/hooks/useOfferTimer";

export function TopBar() {
  const { minutes, seconds, expired } = useOfferTimer();
  const price = useOfferPrice();
  return (
    <div className="sticky top-0 z-40 bg-highlight text-navy">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-3 py-2 text-center text-xs font-bold uppercase tracking-wide sm:text-sm">
        <span>
          Oferta de lançamento · {SHOW_OLD_PRICE && <s className="opacity-60">{brl(OLD_PRICE)}</s>}{" "}
          <strong>{brl2(price)}</strong>
        </span>
        {SHOW_COUNTDOWN && (
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 font-mono text-white"
            role="timer"
            aria-label="Tempo restante da oferta"
          >
            <Timer className="size-3.5" aria-hidden />
            {expired
              ? "Última chance de comprar! 00:00"
              : `Termina em ${pad(minutes)}:${pad(seconds)}`}
          </span>
        )}
      </div>
    </div>
  );
}
