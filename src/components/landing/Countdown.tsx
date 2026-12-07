import { pad } from "@/hooks/useCountdown";
import { useOfferTimer } from "@/hooks/useOfferTimer";
import { cn } from "@/lib/utils";

export const useUrgency = useOfferTimer;

/** Cronômetro vermelho de 15 minutos. Ao zerar, mantém 00:00 e mostra a mensagem de última chance. */
export function Countdown({ className }: { className?: string }) {
  const { minutes, seconds, expired } = useOfferTimer();
  const parts: [string, number][] = [
    ["min", minutes],
    ["seg", seconds],
  ];
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex justify-center gap-3" role="timer" aria-label="Tempo restante da oferta">
        {parts.map(([l, v]) => (
          <div
            key={l}
            className="min-w-20 rounded-xl border-2 border-red-500 bg-red-600 px-3 py-2.5 text-center shadow-soft"
          >
            <span className="block font-display text-3xl font-extrabold tabular-nums text-white">
              {pad(v)}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/85">
              {l}
            </span>
          </div>
        ))}
      </div>
      {expired && (
        <p className="font-display text-base font-extrabold text-red-400" role="alert">
          Última chance de comprar!
        </p>
      )}
    </div>
  );
}

/** Selo vermelho acima do cronômetro. */
export function UrgencyBadge() {
  const { expired } = useOfferTimer();
  return (
    <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-wide text-white shadow-soft sm:text-sm">
      {expired ? "Última chance de comprar!" : "Oferta de lançamento"}
    </p>
  );
}
