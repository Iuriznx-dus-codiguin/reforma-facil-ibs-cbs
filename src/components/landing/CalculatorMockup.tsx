import { TrendingUp } from "lucide-react";

const years = [
  { y: 2026, v: 17.5 }, { y: 2027, v: 18.9 }, { y: 2028, v: 18.9 }, { y: 2029, v: 19.6 },
  { y: 2030, v: 20.4 }, { y: 2031, v: 21.1 }, { y: 2032, v: 21.9 }, { y: 2033, v: 25.6 },
];

export function CalculatorMockup() {
  const max = 28;
  return (
    <figure className="relative mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6" aria-label="Exemplo ilustrativo da calculadora">
      <span className="absolute -top-3 left-5 rounded-full bg-highlight px-3 py-1 text-xs font-bold text-highlight-foreground">Exemplo ilustrativo</span>
      <div className="mb-4 flex items-center gap-2 border-b border-border pb-3">
        <span className="size-2.5 rounded-full bg-up/70" /><span className="size-2.5 rounded-full bg-highlight" /><span className="size-2.5 rounded-full bg-cta" />
        <span className="ml-2 text-xs font-semibold text-muted-foreground">Calculadora Reforma Fácil</span>
      </div>
      <dl className="grid grid-cols-3 gap-2 text-xs">
        {[["Atividade", "Consultoria"], ["Regime", "Lucro Presumido"], ["Faturamento", "R$ 100 mil/mês"]].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-surface p-2"><dt className="text-muted-foreground">{k}</dt><dd className="font-bold">{v}</dd></div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-muted-foreground">Compras com crédito: <strong className="text-foreground">R$ 20 mil/mês</strong></p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-border p-3"><p className="text-xs text-muted-foreground">Carga hoje</p><p className="font-display text-xl font-extrabold">R$ 17.530</p><p className="text-xs font-semibold text-muted-foreground">17,5%</p></div>
        <div className="rounded-xl border border-up/30 bg-up/5 p-3"><p className="text-xs text-muted-foreground">Carga em 2033</p><p className="font-display text-xl font-extrabold text-up">R$ 25.639</p><p className="text-xs font-semibold text-up">25,6%</p></div>
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-up/10 py-2 font-display font-extrabold text-up">
        <TrendingUp className="size-5" aria-hidden /> + R$ 8.109 por mês
      </p>
      <svg viewBox="0 0 320 130" className="mt-4 w-full" role="img" aria-label="Gráfico da carga tributária de 2026 a 2033, subindo de 17,5% para 25,6%">
        {years.map((d, i) => {
          const h = (d.v / max) * 95;
          const x = 8 + i * 39;
          return (
            <g key={d.y}>
              <rect x={x} y={105 - h} width="26" height={h} rx="4" className={i === years.length - 1 ? "fill-up" : "fill-navy"} opacity={i === years.length - 1 ? 1 : 0.35 + i * 0.07} />
              <text x={x + 13} y="122" textAnchor="middle" className="fill-muted-foreground text-[10px]">{String(d.y).slice(2)}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-[11px] leading-snug text-muted-foreground">Exemplo simplificado, cenário oficial vigente, regime pleno em 2033. O resultado da sua empresa depende dos seus números.</figcaption>
    </figure>
  );
}
