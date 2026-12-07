// Mockups feitos em HTML e CSS. Para usar uma imagem real do produto, preencha PRODUCT_IMAGE_URL em offer.ts.
import { PRODUCT_IMAGE_URL } from "@/config/offer";
import { cn } from "@/lib/utils";

type Variant = "grid" | "bars" | "regimes" | "doc" | "map" | "price" | "mind";

/** Miniatura de tela de planilha, usada nos cartões. */
export function MiniSheet({
  variant = "grid",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  const rows = [
    ["Hoje", "17,5%", "R$ 17.530"],
    ["2027", "22,0%", "R$ 22.002"],
    ["2029", "21,0%", "R$ 21.028"],
    ["2033", "25,6%", "R$ 25.639"],
  ];
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-white/10 bg-navy-deep p-2 text-[9px] text-white/80",
        className,
      )}
      aria-hidden
    >
      <div className="mb-1.5 flex items-center justify-between rounded bg-highlight px-1.5 py-0.5 font-bold text-navy">
        <span>
          {variant === "regimes"
            ? "REGIMES"
            : variant === "price"
              ? "FORMADOR DE PREÇOS"
              : variant === "map"
                ? "MAPA DE CNAEs"
                : "IMPACTO IBS + CBS"}
        </span>
        <span>2026–2033</span>
      </div>
      {(variant === "grid" || variant === "price" || variant === "map") && (
        <div className="space-y-0.5">
          {rows.map(([a, b, c], i) => (
            <div key={a} className="grid grid-cols-3 gap-1 rounded bg-white/5 px-1.5 py-1">
              <span>{a}</span>
              <span className={i === 3 ? "font-bold text-red-300" : ""}>{b}</span>
              <span className="text-right font-semibold">{c}</span>
            </div>
          ))}
        </div>
      )}
      {variant === "bars" && (
        <div className="flex h-16 items-end gap-1 px-1">
          {[40, 55, 55, 52, 54, 56, 58, 70].map((h, i) => (
            <span
              key={i}
              className={cn("flex-1 rounded-t", i === 7 ? "bg-red-400" : "bg-sky-400/70")}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      )}
      {variant === "regimes" && (
        <div className="grid grid-cols-2 gap-1">
          {["MEI", "Simples", "Presumido", "Real"].map((r) => (
            <span key={r} className="rounded bg-white/10 px-1.5 py-2 text-center font-semibold">
              {r}
            </span>
          ))}
        </div>
      )}
      {(variant === "doc" || variant === "mind") && (
        <div className="space-y-1.5 py-1">
          <div className="h-1.5 w-4/5 rounded bg-white/30" />
          <div className="h-1.5 w-full rounded bg-white/15" />
          <div className="h-1.5 w-3/5 rounded bg-white/15" />
          <div className="mt-2 grid grid-cols-3 gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-5 rounded bg-highlight/70" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Colagem do produto: caixa, notebook com a planilha e cartões soltos. */
export function ProductCollage({ className }: { className?: string }) {
  if (PRODUCT_IMAGE_URL)
    return (
      <img
        src={PRODUCT_IMAGE_URL}
        alt="Kit Completo Reforma Tributária 2027: planilha, calculadora online, manual e guias"
        className={cn("mx-auto w-full max-w-xl", className)}
      />
    );
  return (
    <div
      className={cn("relative mx-auto aspect-[16/11] w-full max-w-xl sm:aspect-[16/10]", className)}
      role="img"
      aria-label="Kit Completo Reforma Tributária 2027: planilha, calculadora online, manual e guias"
    >
      <MiniSheet
        variant="grid"
        className="absolute left-0 top-[8%] hidden w-[30%] -rotate-3 shadow-soft sm:block"
      />
      <MiniSheet
        variant="bars"
        className="absolute right-0 top-[2%] hidden w-[32%] rotate-2 shadow-soft sm:block"
      />
      <div className="absolute left-1/2 top-[16%] w-[88%] -translate-x-1/2 sm:top-[14%] sm:w-[58%]">
        <div className="rounded-t-xl border-4 border-slate-300 bg-navy-deep p-2 shadow-soft">
          <MiniSheet variant="grid" className="border-0 p-1.5 text-[8px]" />
        </div>
        <div className="mx-auto h-2 w-[108%] -translate-x-[4%] rounded-b-xl bg-slate-300" />
      </div>
      <div className="absolute bottom-[4%] left-[8%] hidden w-[24%] sm:block rounded-md border border-highlight/40 bg-gradient-to-br from-navy to-navy-deep p-2 text-center shadow-soft">
        <p className="font-display text-[9px] font-extrabold leading-tight text-white">
          KIT COMPLETO
          <br />
          <span className="text-highlight">REFORMA 2027</span>
        </p>
        <p className="mt-1 text-[7px] text-white/60">IBS e CBS</p>
      </div>
      <MiniSheet
        variant="regimes"
        className="absolute bottom-[2%] right-[4%] hidden w-[26%] rotate-3 shadow-soft sm:block"
      />
      <span className="absolute left-1/2 top-0 -translate-x-1/2 rounded-md border border-highlight/50 bg-navy-deep px-2.5 py-1 font-display text-[10px] font-extrabold tracking-wide text-highlight">
        CÁLCULO AUTOMÁTICO
      </span>
    </div>
  );
}
