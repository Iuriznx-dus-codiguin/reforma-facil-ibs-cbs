import { useEffect, useState } from "react";

export type Remaining = { total: number; days: number; hours: number; minutes: number; seconds: number };

export function splitRemaining(ms: number): Remaining {
  const t = Math.max(0, ms);
  return {
    total: t,
    days: Math.floor(t / 86400000),
    hours: Math.floor((t / 3600000) % 24),
    minutes: Math.floor((t / 60000) % 60),
    seconds: Math.floor((t / 1000) % 60),
  };
}

/** Contagem até uma data fixa. Retorna null até montar no navegador. */
export function useCountdown(targetIso: string): Remaining | null {
  const [r, setR] = useState<Remaining | null>(null);
  useEffect(() => {
    const target = new Date(targetIso).getTime();
    const tick = () => setR(splitRemaining(target - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);
  return r;
}

export const pad = (n: number) => String(n).padStart(2, "0");
