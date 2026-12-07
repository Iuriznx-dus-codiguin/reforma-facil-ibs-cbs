import { PROMO_END_ISO } from "@/config/offer";
import { pad, useCountdown } from "@/hooks/useCountdown";
import { cn } from "@/lib/utils";

/** Estado da oferta a partir da data fixa PROMO_END_ISO: ativa, e se faltam menos de 24 horas. */
export function useUrgency() {
  const r = useCountdown(PROMO_END_ISO);
  const active = !r || r.total > 0;
  const lastDay = !!r && r.total > 0 && r.total < 86400000;
  return { r, active, lastDay };
}

export function Countdown({ light }: { light?: boolean }) {
  const { r, active } = useUrgency();
  if (!active) return null;
  const parts: [string, number | undefined][] = [
    ["horas", r ? r.days * 24 + r.hours : undefined],
    ["min", r?.minutes],
    ["seg", r?.seconds],
  ];
  const withDays = !r || r.days > 0;
  const list: [string, number | undefined][] = withDays
    ? [
        ["dias", r?.days],
        ["horas", r?.hours],
        ["min", r?.minutes],
        ["seg", r?.seconds],
      ]
    : parts;
  return (
    <div
      className="flex justify-center gap-2.5"
      role="timer"
      aria-label="Tempo até o fim da oferta de lançamento"
    >
      {list.map(([l, v]) => (
        <div
          key={l}
          className={cn(
            "min-w-16 rounded-xl border px-2 py-2.5 text-center",
            light ? "border-highlight/30 bg-white/5" : "border-highlight/30 bg-navy",
          )}
        >
          <span className="block font-display text-2xl font-extrabold text-highlight">
            {v === undefined ? "--" : pad(v)}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-white/70">{l}</span>
        </div>
      ))}
    </div>
  );
}

/** Selo acima da contagem: "última chance" só aparece quando faltam menos de 24 horas. */
export function UrgencyBadge() {
  const { active, lastDay } = useUrgency();
  if (!active) return null;
  return (
    <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-highlight px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-wide text-navy shadow-cta sm:text-sm">
      {lastDay ? "Última chance — oferta termina hoje" : "Oferta de lançamento"}
    </p>
  );
}
