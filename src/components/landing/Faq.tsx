import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GUARANTEE_DAYS } from "@/config/offer";
import { Section, SectionTitle } from "./CtaButton";

export const faqs: readonly (readonly [string, string])[] = [
  [
    "Como recebo o acesso?",
    "Por e-mail, logo após a confirmação do pagamento, com os arquivos e o código da calculadora online.",
  ],
  [
    "Preciso saber Excel?",
    "Não. A calculadora online é guiada: você informa regime, setor e faturamento e vê o resultado.",
  ],
  [
    "Serve para o meu regime e setor?",
    "Serve para MEI, Simples Nacional, Lucro Presumido, Lucro Real e pessoa física, em 13 setores.",
  ],
  [
    "Funciona no celular?",
    "A calculadora online sim. As planilhas rodam no Excel e no Google Sheets.",
  ],
  ["Tem mensalidade?", "Não. É pagamento único."],
  [
    "E se eu não gostar?",
    `Você tem ${GUARANTEE_DAYS} dias de garantia e a devolução é integral, pelo próprio checkout.`,
  ],
];

export function Faq() {
  return (
    <Section tone="white">
      <SectionTitle title="Perguntas frequentes" />
      <Accordion
        type="single"
        collapsible
        className="mx-auto max-w-3xl rounded-2xl border border-border bg-card px-5 shadow-soft"
      >
        {faqs.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="text-left font-display text-base font-bold">
              {q}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
