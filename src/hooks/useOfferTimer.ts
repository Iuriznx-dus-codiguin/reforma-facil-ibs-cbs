import { useEffect, useState } from "react";
import { TIMER_MINUTES } from "@/config/offer";

const KEY = "rf:timer-end";

/** Instante final do cronômetro: gravado na primeira visita e mantido nas seguintes. */
function readEnd(): number {
  const now = Date.now();
  try {
    const saved = Number(localStorage.getItem(KEY));
    if (saved > 0) return saved;
    const end = now + TIMER_MINUTES * 60000;
    localStorage.setItem(KEY, String(end));
    return end;
  } catch {
    return now + TIMER_MINUTES * 60000;
  }
}

export type OfferTimer = { ready: boolean; expired: boolean; minutes: number; seconds: number };

/** Cronômetro de 15 minutos. Antes de montar no navegador mostra o tempo cheio, sem piscar. */
export function useOfferTimer(): OfferTimer {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = readEnd();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  const ms = left ?? TIMER_MINUTES * 60000;
  return {
    ready: left !== null,
    expired: left === 0,
    minutes: Math.floor(ms / 60000),
    seconds: Math.floor((ms / 1000) % 60),
  };
}
