import { Timer } from "lucide-react";
import { LAUNCH_ANCHOR_PRICE, LAUNCH_PRICE, SHOW_COUNTDOWN, SHOW_OLD_PRICE, TOPBAR_TIMER_MINUTES, brl2 } from "@/config/offer";
import { pad, useSessionTimer } from "@/hooks/useCountdown";

export function TopBar() {
  const r = useSessionTimer(TOPBAR_TIMER_MINUTES);
  return (
    <div className="sticky top-0 z-40 bg-highlight px-3 py-2 text-highlight-foreground shadow-soft">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm font-semibold">
        <span>
          Oferta de lançamento{" "}
          {SHOW_OLD_PRICE && <s className="opacity-70">{brl2(LAUNCH_ANCHOR_PRICE)}</s>}{" "}
          <strong className="font-extrabold">{brl2(LAUNCH_PRICE)}</strong>
        </span>
        {SHOW_COUNTDOWN && (
          <span className="inline-flex items-center gap-1 rounded-md bg-navy px-2 py-0.5 font-mono text-navy-foreground" aria-label="Tempo restante da oferta">
            <Timer className="size-4" aria-hidden />
            {r ? `${pad(r.minutes)}:${pad(r.seconds)}` : `${pad(TOPBAR_TIMER_MINUTES)}:00`}
            <span className="sr-only"> para o fim da oferta</span>
          </span>
        )}
        <span className="hidden sm:inline">para o fim da oferta</span>
      </div>
    </div>
  );
}
