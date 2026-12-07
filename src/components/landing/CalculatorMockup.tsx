import { TrendingDown, TrendingUp } from "lucide-react";
import { brl } from "@/config/offer";
import { cn } from "@/lib/utils";

export type Scenario = {
  key: string;
  label: string;
  atividade: string;
  regime: string;
  faturamento: string;
  compras: string;
  hoje: number;
  fim: number;
  /** carga em % do faturamento, de 2026 a 2033 (valores calculados pelo motor da calculadora) */
  serie: number[];
};

const YEARS = [2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];

// Valores gerados pelo motor de cálculo do produto (cenário oficial vigente, Lucro Presumido, faturamento de R$ 100 mil por mês).
export const scenarios: Scenario[] = [
  {
    key: "servicos",
    label: "Serviços",
    atividade: "Consultoria",
    regime: "Lucro Presumido",
    faturamento: "R$ 100 mil/mês",
    compras: "R$ 20 mil/mês",
    hoje: 17530,
    fim: 25639,
    serie: [17.5, 22.0, 22.0, 21.0, 21.7, 22.3, 22.8, 25.6],
  },
  {
    key: "comercio",
    label: "Comércio",
    atividade: "Loja de varejo",
    regime: "Lucro Presumido",
    faturamento: "R$ 100 mil/mês",
    compras: "R$ 65 mil/mês",
    hoje: 13130,
    fim: 9612,
    serie: [13.1, 13.0, 13.0, 12.1, 11.9, 11.6, 11.4, 9.6],
  },
];

const pct = (n = 0) => `${n.toFixed(1).replace(".", ",")}%`;

export function CalculatorMockup({ scenario }: { scenario: Scenario }) {
  const up = scenario.fim > scenario.hoje;
  const diff = Math.abs(scenario.fim - scenario.hoje);
  const max = Math.max(...scenario.serie) * 1.12;
  const Arrow = up ? TrendingUp : TrendingDown;
  return (
    <figure
      className="relative mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-navy-deep p-5 text-white shadow-soft sm:p-6"
      aria-label="Exemplo ilustrativo da calculadora"
    >
      <span className="absolute -top-3 left-5 rounded-full bg-highlight px-3 py-1 text-xs font-bold text-navy">
        Exemplo ilustrativo
      </span>
      <dl className="mt-1 grid grid-cols-3 gap-2 text-xs">
        {[
          ["Atividade", scenario.atividade],
          ["Regime", scenario.regime],
          ["Faturamento", scenario.faturamento],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-white/10 p-2">
            <dt className="text-white/60">{k}</dt>
            <dd className="font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-white/60">
        Compras com crédito: <strong className="text-white">{scenario.compras}</strong>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/15 p-3">
          <p className="text-xs text-white/60">Carga hoje</p>
          <p className="font-display text-xl font-extrabold">{brl(scenario.hoje)}</p>
          <p className="text-xs font-semibold text-white/60">{pct(scenario.serie[0])}</p>
        </div>
        <div
          className={cn(
            "rounded-xl border p-3",
            up ? "border-red-400/40 bg-red-500/10" : "border-green/40 bg-green/10",
          )}
        >
          <p className="text-xs text-white/60">Carga em 2033</p>
          <p
            className={cn(
              "font-display text-xl font-extrabold",
              up ? "text-red-300" : "text-green",
            )}
          >
            {brl(scenario.fim)}
          </p>
          <p className={cn("text-xs font-semibold", up ? "text-red-300" : "text-green")}>
            {pct(scenario.serie[7])}
          </p>
        </div>
      </div>
      <p
        className={cn(
          "mt-3 flex items-center justify-center gap-2 rounded-lg py-2 font-display font-extrabold",
          up ? "bg-red-500/15 text-red-300" : "bg-green/15 text-green",
        )}
      >
        <Arrow className="size-5" aria-hidden /> {up ? "+" : "−"} {brl(diff)} por mês
      </p>
      <svg
        viewBox="0 0 320 130"
        className="mt-4 w-full"
        role="img"
        aria-label={`Carga tributária de 2026 a 2033, de ${pct(scenario.serie[0])} para ${pct(scenario.serie[7])} do faturamento`}
      >
        {scenario.serie.map((v, i) => {
          const h = (v / max) * 95;
          const x = 8 + i * 39;
          const last = i === scenario.serie.length - 1;
          return (
            <g key={YEARS[i]}>
              <rect
                x={x}
                y={105 - h}
                width="26"
                height={h}
                rx="4"
                className={last ? (up ? "fill-red-400" : "fill-green") : "fill-white"}
                opacity={last ? 1 : 0.35}
              />
              <text x={x + 13} y="122" textAnchor="middle" className="fill-white/60 text-[10px]">
                {String(YEARS[i]).slice(2)}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-[11px] leading-snug text-white/50">
        Cenário oficial vigente, regime pleno em 2033.
      </figcaption>
    </figure>
  );
}
