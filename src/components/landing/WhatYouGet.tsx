import {
  BookOpen,
  Calculator,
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
import { MiniSheet } from "./Mockups";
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
      "Carga de hoje comparada com cada ano, de 2026 a 2033",
      "Resultado automático, é só preencher os campos",
      "Funciona no Excel e no Google Sheets",
    ],
    media: {
      kind: "placeholder",
      render: <MiniSheet variant="grid" className="w-full max-w-md border-0 p-3 text-xs" />,
    },
  },
  {
    Icon: Globe,
    t: "Calculadora online completa",
    d: "A versão mais completa do kit, direto no navegador ou no celular, sem instalar nada.",
    points: [
      "MEI, Simples Nacional, Lucro Presumido, Lucro Real e autônomo",
      "Setor, faturamento, margem e compras que geram crédito",
      "Histórico de simulações, linha do tempo e premissas editáveis",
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

function KitRow({ item, index }: { item: KitItem; index: number }) {
  const { Icon, t, d, points, media, bonus, value } = item;
  const flip = index % 2 === 1;
  return (
    <li className="grid items-center gap-6 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
      <ProtectedMedia media={media} label={`Amostra: ${t}`} className={cn(flip && "lg:order-2")} />
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-lg",
              bonus ? "bg-green text-navy" : "bg-highlight text-navy",
            )}
          >
            <Icon className="size-5" aria-hidden />
          </span>
          {bonus ? (
            <span className="rounded-full bg-green/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-green">
              Bônus #{bonus}
            </span>
          ) : (
            <span className="rounded-full bg-highlight/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-highlight">
              Ferramenta principal
            </span>
          )}
        </div>
        <h3 className="mt-4 font-display text-xl font-bold leading-snug sm:text-2xl">{t}</h3>
        <p className="mt-2 text-white/80">{d}</p>
        <ul className="mt-4 space-y-2">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5 text-sm sm:text-base">
              <Check className="mt-0.5 size-5 shrink-0 text-highlight" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        {bonus && value && SHOW_BONUS_VALUES && (
          <p className="mt-5 text-sm font-bold">
            Valor: <s className="text-white/60">{brl(value)}</s>{" "}
            <span className="font-extrabold text-green">GRÁTIS hoje</span>
          </p>
        )}
      </div>
    </li>
  );
}

const steps = [
  { Icon: Calculator, t: "Calcule", d: "Planilha, calculadora online e planejador de preços" },
  { Icon: BookOpen, t: "Entenda", d: "Manual simplificado e mapa mental" },
  { Icon: ListChecks, t: "Aplique", d: "Guia passo a passo e mapa das CNAEs" },
];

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

      <ol className="mx-auto mb-12 grid max-w-4xl gap-3 sm:grid-cols-3">
        {steps.map(({ Icon, t, d }, i) => (
          <li
            key={t}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-highlight font-display font-extrabold text-navy">
              {i + 1}
            </span>
            <span>
              <span className="flex items-center gap-1.5 font-display font-bold">
                <Icon className="size-4 text-highlight" aria-hidden />
                {t}
              </span>
              <span className="block text-sm text-white/70">{d}</span>
            </span>
          </li>
        ))}
      </ol>

      <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide text-highlight">
        <Zap className="size-5" aria-hidden />
        Ferramentas principais
      </h3>
      <ul className="space-y-6">
        {tools.map((item, i) => (
          <KitRow key={item.t} item={item} index={i} />
        ))}
      </ul>

      <div className="mb-5 mt-14 flex flex-wrap items-end justify-between gap-3">
        <h3 className="flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide text-green">
          <Gift className="size-5" aria-hidden />
          Bônus inclusos na compra de hoje
        </h3>
        <p className="text-sm text-white/70">Você leva os 4 sem pagar nada a mais.</p>
      </div>
      <ul className="space-y-6">
        {bonuses.map((item, i) => (
          <KitRow key={item.t} item={item} index={i + tools.length} />
        ))}
      </ul>

      <div className="mt-12 text-center">
        <p className="mb-5 text-sm font-semibold text-white/80">
          Acesso imediato após a compra · Pagamento único
        </p>
        <CtaButton label="Quero o kit completo" location="what-you-get" />
      </div>
    </Section>
  );
}
