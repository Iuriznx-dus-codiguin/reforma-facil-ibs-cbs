import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  BookOpen,
  Check,
  FileSpreadsheet,
  Gift,
  Globe,
  ListChecks,
  Map,
  Network,
  Tag,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { BONUS_VALUES, SHOW_BONUS_VALUES, brl } from "@/config/offer";
import { cn } from "@/lib/utils";
import { CtaButton, Hl, Section, SectionTitle } from "./CtaButton";
import { ProtectedMedia, type Media } from "./ProtectedMedia";

export type KitItem = {
  Icon: LucideIcon;
  /** Nome curto, usado na lista da caixa da oferta. */
  t: string;
  d: string;
  points: string[];
  media: Media;
  /** Número do bônus. Ausente: ferramenta principal do kit. */
  bonus?: number;
  value?: number;
};

// Amostras em /public/kit: geradas com resolução reduzida, desfoque leve e marca d'água.
// Para trocar uma amostra, substitua o arquivo mantendo o nome.
export const kit: KitItem[] = [
  {
    Icon: FileSpreadsheet,
    t: "Planilha Calculadora IBS e CBS",
    d: "Preencha os dados da empresa e veja na hora quanto paga hoje e quanto vai pagar em cada ano da transição.",
    points: [
      "Carga de hoje comparada com cada ano, de 2026 a 2033, tributo por tributo",
      "Campos para Simples Nacional, MEI, créditos e IPI",
      "Funciona no Excel e no Google Sheets",
    ],
    media: { kind: "image", src: "/kit/planilha-calculadora.webp", ratio: 1100 / 618 },
  },
  {
    Icon: Globe,
    t: "Calculadora online completa",
    d: "A versão mais completa do kit, direto no navegador ou no celular, sem instalar nada.",
    points: [
      "Comparativo lado a lado: tributação atual vs IBS e CBS (2026 a 2033)",
      "Calculadora de créditos e não cumulatividade",
      "Módulos avançados A, B e C (mix de produtos, fornecedores do Simples e ICMS-ST)",
    ],
    media: {
      kind: "video",
      src: "/kit/calculadora-online.mp4",
      poster: "/kit/calculadora-online-poster.webp",
    },
  },
  {
    Icon: Map,
    t: "Mapa das CNAEs por segmento",
    d: "Encontre a sua atividade e saiba em qual segmento ela entra na reforma, com instruções do que observar.",
    points: [
      "Divisões de CNAE ligadas ao segmento da calculadora",
      "Tributo de hoje (ICMS ou ISS) e tratamento no IBS e na CBS",
      "Alerta com o cuidado específico de cada atividade",
    ],
    media: { kind: "video", src: "/kit/mapa-cnaes.mp4", poster: "/kit/mapa-cnaes-poster.webp" },
  },
  {
    Icon: Tag,
    t: "Planejador de Preços Pós-Reforma",
    d: "Calcula o preço de venda do seu produto ou serviço depois da reforma, já com IBS, CBS e IPI.",
    points: [
      "Preço que mantém a sua margem, hoje e no ano escolhido",
      "Custos, despesas, créditos e tributos considerados no cálculo",
      "Mostra quanto a margem muda se você mantiver o preço atual",
    ],
    media: { kind: "image", src: "/kit/planejador-precos.webp", ratio: 1100 / 618 },
    bonus: 1,
    value: BONUS_VALUES.formador,
  },
  {
    Icon: BookOpen,
    t: "Manual da Reforma Tributária simplificado",
    d: "A reforma em linguagem de dono de empresa: o que muda, quando muda e o que fazer agora.",
    points: [
      "IBS, CBS, créditos e split payment sem juridiquês",
      "Quem sobe, quem desce e quem fica igual, por perfil",
      "O que gera crédito e o que não gera",
    ],
    media: {
      kind: "video",
      src: "/kit/manual-simplificado.mp4",
      poster: "/kit/manual-simplificado-poster.webp",
    },
    bonus: 2,
    value: BONUS_VALUES.manual,
  },
  {
    Icon: ListChecks,
    t: "Guia passo a passo para aplicar o kit",
    d: "Como usar e aplicar cada ferramenta do kit na sua empresa, do começo ao resultado.",
    points: [
      "Quais dados separar antes de começar",
      "Preenchimento campo por campo, com casos resolvidos",
      "Perguntas prontas para levar ao seu contador",
    ],
    media: {
      kind: "video",
      src: "/kit/guia-passo-a-passo.mp4",
      poster: "/kit/guia-passo-a-passo-poster.webp",
    },
    bonus: 3,
    value: BONUS_VALUES.guia,
  },
  {
    Icon: Network,
    t: "Mapa mental da nova tributação",
    d: "A reforma inteira em uma página, para entender rápido e consultar sempre que precisar.",
    points: [
      "O que muda, linha do tempo e como o imposto é calculado",
      "Créditos, regimes, tratamentos e split payment",
      "Plano de ação em 5 passos para a sua empresa",
    ],
    media: { kind: "image", src: "/kit/mapa-mental.webp", ratio: 795 / 545 },
    bonus: 4,
    value: BONUS_VALUES.mapaMental,
  },
];

const tools = kit.filter((k) => !k.bonus);
const bonuses = kit.filter((k) => k.bonus);

function KitCard({ item, index }: { item: KitItem; index: number }) {
  const { Icon, t, d, points, media, bonus, value } = item;
  const flip = index % 2 === 1;
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-6 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-10">
      <ProtectedMedia media={media} label={`Amostra: ${t}`} className={cn(flip && "lg:order-2")} />
      <div className="px-1 pb-1 lg:p-0">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-lg lg:size-10",
              bonus ? "bg-green text-navy" : "bg-highlight text-navy",
            )}
          >
            <Icon className="size-4 lg:size-5" aria-hidden />
          </span>
          {bonus ? (
            <span className="rounded-full bg-green/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-green lg:text-xs">
              Bônus #{bonus}
            </span>
          ) : (
            <span className="rounded-full bg-highlight/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-highlight lg:text-xs">
              Ferramenta principal
            </span>
          )}
        </div>
        <h4 className="mt-3 font-display text-lg font-bold leading-snug lg:mt-4 lg:text-2xl">
          {t}
        </h4>
        <p className="mt-1.5 text-sm text-white/80 lg:mt-2 lg:text-base">{d}</p>
        <ul className="mt-3 space-y-1.5 lg:mt-4 lg:space-y-2">
          {points.map((p) => (
            <li key={p} className="flex gap-2 text-[13px] leading-snug lg:gap-2.5 lg:text-base">
              <Check className="mt-0.5 size-4 shrink-0 text-highlight lg:size-5" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        {bonus && value && SHOW_BONUS_VALUES && (
          <p className="mt-4 text-sm font-bold lg:mt-5">
            Valor: <s className="text-white/60">{brl(value)}</s>{" "}
            <span className="font-extrabold text-green">GRÁTIS hoje</span>
          </p>
        )}
      </div>
    </article>
  );
}

const AUTO_MS = 6000; // tempo em cada card antes de deslizar para o próximo
const RESUME_MS = 9000; // pausa depois que o cliente mexe no carrossel

/** Celular e tablet: carrossel que desliza sozinho, devagar. Computador (lg): lista. */
function KitCarousel({
  items,
  offset,
  label,
}: {
  items: KitItem[];
  offset: number;
  label: string;
}) {
  const [ref, api] = useEmblaCarousel({
    loop: true,
    align: "center",
    duration: 45,
    breakpoints: { "(min-width: 1024px)": { active: false } },
  });
  const [selected, setSelected] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  // momento a partir do qual pode deslizar de novo
  const nextAt = useRef(0);

  const pause = useCallback(() => {
    nextAt.current = Date.now() + RESUME_MS;
  }, []);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => {
      setSelected(api.selectedScrollSnap());
      nextAt.current = Math.max(nextAt.current, Date.now() + AUTO_MS);
    };
    onSelect();
    api.on("select", onSelect).on("reInit", onSelect).on("pointerDown", pause);
    return () => {
      api.off("select", onSelect).off("reInit", onSelect).off("pointerDown", pause);
    };
  }, [api, pause]);

  // só desliza sozinho enquanto o carrossel está na tela
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        const now = !!e?.isIntersecting;
        // ao chegar na seção, mostra o primeiro card pelo tempo completo
        if (now && !visible.current) nextAt.current = Date.now() + AUTO_MS;
        visible.current = now;
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!api) return;
    const id = window.setInterval(() => {
      if (!visible.current || Date.now() < nextAt.current) return;
      if (window.matchMedia("(min-width: 1024px)").matches) return;
      api.scrollNext();
    }, 500);
    return () => window.clearInterval(id);
  }, [api]);

  return (
    <div ref={root} role="region" aria-roledescription="carrossel" aria-label={label}>
      <div ref={ref} className="-mx-4 overflow-hidden px-4 lg:mx-0 lg:overflow-visible lg:px-0">
        <ul className="flex touch-pan-y gap-3 lg:block lg:space-y-6">
          {items.map((item, i) => (
            <li
              key={item.t}
              className="min-w-0 shrink-0 grow-0 basis-[88%] sm:basis-[70%] lg:basis-auto"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${items.length}: ${item.t}`}
            >
              <KitCard item={item} index={i + offset} />
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 lg:hidden">
        {items.map((item, i) => (
          <button
            key={item.t}
            type="button"
            aria-label={`Ver ${item.t}`}
            aria-current={i === selected}
            onClick={() => {
              pause();
              api?.scrollTo(i);
            }}
            className="grid size-6 place-items-center"
          >
            <span
              className={cn(
                "block h-2 rounded-full transition-all",
                i === selected ? "w-6 bg-highlight" : "w-2 bg-white/30",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function WhatYouGet() {
  return (
    <Section tone="navy" id="kit">
      <SectionTitle
        light
        title={
          <>
            Veja por dentro <Hl>tudo o que vem no kit</Hl>
          </>
        }
        subtitle="São 7 materiais que trabalham juntos: você calcula o impacto, entende a reforma e aplica na sua empresa."
      />

      <h3 className="mb-4 flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-highlight sm:mb-5 sm:text-lg">
        <Zap className="size-5" aria-hidden />
        Ferramentas principais
      </h3>
      <KitCarousel items={tools} offset={0} label="Ferramentas principais do kit" />

      <div className="mb-4 mt-10 flex flex-wrap items-end justify-between gap-x-3 gap-y-1 sm:mb-5 sm:mt-14">
        <h3 className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-green sm:text-lg">
          <Gift className="size-5" aria-hidden />
          Bônus inclusos na compra de hoje
        </h3>
        <p className="text-sm text-white/70">Você leva os 4 sem pagar nada a mais.</p>
      </div>
      <KitCarousel items={bonuses} offset={tools.length} label="Bônus do kit" />

      <div className="mt-10 text-center sm:mt-12">
        <p className="mb-5 text-sm font-semibold text-white/80">
          Acesso imediato após a compra · Pagamento único
        </p>
        <CtaButton label="Quero o kit completo" location="what-you-get" />
      </div>
    </Section>
  );
}
