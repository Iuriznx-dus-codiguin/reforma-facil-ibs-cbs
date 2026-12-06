import { PROMO_END_ISO } from "@/config/offer";
import { pad, useCountdown } from "@/hooks/useCountdown";
import { cn } from "@/lib/utils";

export function Countdown({ light }: { light?: boolean }) {
  const r = useCountdown(PROMO_END_ISO);
  if (r && r.total === 0) return null;
  const parts: [string, number | undefined][] = [["dias", r?.days], ["horas", r?.hours], ["min", r?.minutes], ["seg", r?.seconds]];
  return (
    <div className="flex justify-center gap-2" role="timer" aria-label="Tempo até o fim do valor de lançamento">
      {parts.map(([l, v]) => (
        <div key={l} className={cn("min-w-14 rounded-lg px-2 py-2 text-center", light ? "bg-navy-foreground/10" : "bg-navy text-navy-foreground")}>
          <span className="block font-mono text-xl font-bold">{v === undefined ? "--" : pad(v)}</span>
          <span className="text-[10px] uppercase tracking-wider opacity-80">{l}</span>
        </div>
      ))}
    </div>
  );
}
