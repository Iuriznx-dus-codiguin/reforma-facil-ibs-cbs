import { BONUS_VALUES, SHOW_BONUS_VALUES, brl } from "@/config/offer";
import { Section } from "./CtaButton";
import { MiniSheet } from "./Mockups";

export const bonuses = [
  {
    n: 1,
    t: "Formador de Preços Pós-Reforma",
    d: "Descubra o preço de venda que mantém a sua margem com IBS e CBS, ano a ano.",
    v: BONUS_VALUES.formador,
    thumb: "price" as const,
  },
  {
    n: 2,
    t: "Guia de Uso Passo a Passo",
    d: "O que preencher, como interpretar o resultado e como apresentar ao cliente.",
    v: BONUS_VALUES.guia,
    thumb: "doc" as const,
  },
  {
    n: 3,
    t: "Manual Simplificado da Reforma",
    d: "Os principais conceitos de IBS, CBS e Split Payment explicados de forma simples e direta.",
    v: BONUS_VALUES.manual,
    thumb: "doc" as const,
  },
  {
    n: 4,
    t: "Mapa Mental sem Complicação da Reforma Tributária",
    d: "Conceitos de forma rápida e visual para consultar sempre que precisar.",
    v: BONUS_VALUES.mapaMental,
    thumb: "mind" as const,
  },
];

export function BonusStack() {
  return (
    <Section tone="navy">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">E ainda tem mais...</h2>
        <p className="mx-auto mt-5 inline-block rounded-2xl border border-green/40 bg-green/10 px-6 py-3 text-sm font-semibold sm:text-base">
          🎁 Ao adquirir hoje, você leva estes bônus{" "}
          <strong className="block font-display text-xl font-extrabold text-green">
            100% GRÁTIS
          </strong>
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
        {bonuses.map((b) => (
          <article
            key={b.n}
            className="relative rounded-2xl bg-card p-5 pt-7 text-center text-card-foreground shadow-soft"
          >
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-down px-4 py-1 text-xs font-extrabold text-white">
              BÔNUS #{b.n}
            </span>
            <MiniSheet variant={b.thumb} />
            <h3 className="mt-4 font-display text-base font-bold leading-snug">{b.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
            {SHOW_BONUS_VALUES && (
              <p className="mt-4 text-sm font-bold">
                Valor: <s className="text-red-500">{brl(b.v)}</s>{" "}
                <span className="font-extrabold text-down">GRÁTIS</span>
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
