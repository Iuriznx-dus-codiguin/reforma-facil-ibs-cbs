import { Section } from "./CtaButton";

export function PainSection() {
  return (
    <Section tone="navy">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">Todo mundo fala em IBS e CBS. Ninguém te mostra o número da <span className="text-highlight">SUA</span> empresa.</h2>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-navy-foreground/85 sm:text-lg">
          <p>A maior mudança tributária em 60 anos já está em andamento. 2026 é o ano-teste, com CBS de 0,9% e IBS de 0,1% compensáveis. Em 2027 a CBS substitui PIS e Cofins e o IPI é zerado. De 2029 a 2032, ICMS e ISS vão sendo trocados pelo IBS. Em 2033 o sistema fica pleno, com teto legal de 26,5% somando CBS e IBS.</p>
          <p>Cada empresa será afetada de um jeito, porque depende de regime, setor, créditos e do tratamento de cada produto ou serviço. Comparar alíquotas nominais não responde nada.</p>
          <p className="border-l-4 border-highlight pl-4 font-semibold text-navy-foreground">Quem descobre o impacto agora ajusta preço, margem e contrato com calma. Quem descobre em 2027 corrige no susto.</p>
        </div>
        <a href="#como-funciona" className="mt-8 inline-flex min-h-12 items-center rounded-xl border-2 border-navy-foreground/40 px-6 font-bold transition hover:bg-navy-foreground/10">Ver como funciona</a>
      </div>
    </Section>
  );
}
