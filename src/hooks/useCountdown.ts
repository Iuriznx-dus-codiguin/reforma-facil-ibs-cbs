import { useEffect, useState } from "react";

export type Remaining = { total: number; days: number; hours: number; minutes: number; seconds: number };

function split(ms: number): Remaining {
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
    const tick = () => setR(split(target - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);
  return r;
}

/** Cronômetro de N minutos que persiste durante a sessão do navegador. */
export function useSessionTimer(minutes: number, key = "rf_timer_end"): Remaining | null {
  const [r, setR] = useState<Remaining | null>(null);
  useEffect(() => {
    let end = Number(sessionStorage.getItem(key));
    if (!end || end < Date.now()) {
      end = Date.now() + minutes * 60000;
      sessionStorage.setItem(key, String(end));
    }
    const tick = () => setR(split(end - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [minutes, key]);
  return r;
}

export const pad = (n: number) => String(n).padStart(2, "0");
