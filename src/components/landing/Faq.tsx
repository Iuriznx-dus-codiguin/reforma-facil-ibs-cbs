import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { GUARANTEE_DAYS, UPDATED_AT } from "@/config/offer";
import { Section, SectionTitle } from "./CtaButton";

const faqs = [
  ["Serve para qual regime?", "MEI, Simples Nacional, Lucro Presumido, Lucro Real e autônomo."],
  ["Preciso saber Excel?", "Não. Você preenche só as células amarelas. E a calculadora online dispensa a planilha."],
  ["Funciona no celular?", "A calculadora online, sim. A planilha funciona melhor no Excel e também roda no LibreOffice e no Google Sheets."],
  ["Os números são oficiais?", "São estimativas educativas sobre cenários que ainda dependem do Senado e da regulamentação. Os parâmetros são editáveis e têm fonte."],
  ["E se as alíquotas mudarem?", `Você edita ou troca o cenário. O kit vem na versão de ${UPDATED_AT}, e o Acesso Vitalício entrega as versões novas automaticamente.`],
  ["Substitui meu contador?", "Não. Ajuda você a conversar melhor com ele: o guia traz 10 perguntas para levar à reunião."],
  ["Como recebo?", "Por e-mail, após a confirmação do pagamento, com os arquivos e o código de acesso da calculadora online."],
  ["Vale para o meu setor?", "São 13 setores pré-configurados, e o módulo A permite misturar tratamentos diferentes."],
  ["Tem mensalidade?", "Não. É pagamento único."],
  ["E a garantia?", `${GUARANTEE_DAYS} dias, com devolução integral pelo próprio checkout.`],
] as const;

export function Faq() {
  return (
    <Section tone="surface">
      <SectionTitle title="Perguntas frequentes" />
      <Accordion type="single" collapsible className="mx-auto max-w-3xl rounded-2xl bg-card px-5 shadow-soft">
        {faqs.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="text-left text-base font-semibold">{q}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
