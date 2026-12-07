import { pad } from "@/hooks/useCountdown";
import { useOfferTimer } from "@/hooks/useOfferTimer";
import { cn } from "@/lib/utils";

/** Cronômetro vermelho de 15 minutos. Ao zerar, mantém 00:00 e mostra a mensagem de última chance. */
export function Countdown({ className }: { className?: string }) {
  const { minutes, seconds, expired } = useOfferTimer();
  const parts: [string, number][] = [
    ["min", minutes],
    ["seg", seconds],
  ];
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex justify-center gap-2" role="timer" aria-label="Tempo restante da oferta">
        {parts.map(([l, v]) => (
          <div key={l} className="min-w-14 rounded-lg bg-red-600 px-2.5 py-1.5 text-center">
            <span className="block font-display text-2xl font-extrabold tabular-nums leading-none text-white">
              {pad(v)}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-widest text-white/85">
              {l}
            </span>
          </div>
        ))}
      </div>
      {expired && (
        <p className="font-display text-sm font-extrabold text-red-500" role="alert">
          Última chance de comprar!
        </p>
      )}
    </div>
  );
}
