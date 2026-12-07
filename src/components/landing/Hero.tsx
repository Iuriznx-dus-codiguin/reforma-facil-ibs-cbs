import { Check } from "lucide-react";
import { GUARANTEE_DAYS, SALES_COUNT, VIDEO_URL } from "@/config/offer";
import { Brand } from "./Brand";
import { CtaButton, Hl } from "./CtaButton";
import { ProductCollage } from "./Mockups";

function Video() {
  const file = /\.(mp4|webm)(\?.*)?$/i.test(VIDEO_URL);
  return (
    <div className="mx-auto mt-8 aspect-video w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-black shadow-soft">
      {file ? (
        <video src={VIDEO_URL} controls playsInline preload="metadata" className="size-full" />
      ) : (
        <iframe
          src={VIDEO_URL}
          title="Vídeo de apresentação"
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="size-full"
        />
      )}
    </div>
  );
}

export function Hero() {
  const chips = ["Atualizado 2026", "Baseada na LC 214/2025", `Garantia de ${GUARANTEE_DAYS} dias`];
  return (
    <header
      id="hero"
      className="grid-bg bg-navy-deep px-4 pb-14 pt-6 text-navy-foreground sm:pb-20"
    >
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 flex justify-center sm:justify-start">
          <Brand />
        </div>
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-highlight sm:text-xs">
          Kit Completo Reforma Tributária 2027 — IBS e CBS
        </p>
        <h1 className="mt-4 text-[1.75rem] font-extrabold leading-[1.15] sm:text-5xl">
          Descubra quanto o <Hl>IBS e a CBS</Hl> vão mudar os impostos da sua empresa na prática com
          o <Hl>Kit Completo da Reforma Tributária 2027.</Hl>
        </h1>
        {VIDEO_URL ? (
          <Video />
        ) : (
          <div className="mt-8">
            <ProductCollage />
          </div>
        )}
        <p className="mx-auto mt-8 max-w-2xl text-base text-white/85 sm:text-lg">
          <strong className="text-highlight">Evite surpresas:</strong> kit completo com calculadora,
          planilhas, guias e bônus para entender o impacto do IBS e da CBS.{" "}
          <strong className="text-white">
            Resultado imediato, comparativo por regime e o melhor caminho, de forma simples e sem
            complicação.
          </strong>
        </p>
        <div className="mt-7">
          <CtaButton label="Quero o kit completo" location="hero" />
        </div>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold">
          {chips.map((c) => (
            <li key={c} className="inline-flex items-center gap-1.5">
              <Check className="size-4 text-highlight" aria-hidden />
              {c}
            </li>
          ))}
        </ul>
        {SALES_COUNT !== null && (
          <p className="mt-3 text-sm font-semibold text-highlight">
            +{SALES_COUNT.toLocaleString("pt-BR")} empresas já simularam
          </p>
        )}
      </div>
    </header>
  );
}
