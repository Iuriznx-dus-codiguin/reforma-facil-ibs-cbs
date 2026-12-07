import { createFileRoute } from "@tanstack/react-router";
import { BonusStack } from "@/components/landing/BonusStack";
import { Comparison } from "@/components/landing/Comparison";
import { DemoSection } from "@/components/landing/DemoSection";
import { ExplainSection } from "@/components/landing/ExplainSection";
import { Faq, faqs } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { ForWhom } from "@/components/landing/ForWhom";
import { Guarantee } from "@/components/landing/Guarantee";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { NumbersOnScreen } from "@/components/landing/NumbersOnScreen";
import { OfferBox } from "@/components/landing/OfferBox";
import { StickyCta } from "@/components/landing/StickyCta";
import { Testimonials } from "@/components/landing/Testimonials";
import { TopBar } from "@/components/landing/TopBar";
import { WhatYouGet } from "@/components/landing/WhatYouGet";
import { BRAND_NAME, PRICE_MAIN } from "@/config/offer";
import { useTracking } from "@/hooks/useTracking";

const TITLE = "Kit Completo Reforma Tributária 2027 | IBS e CBS para sua empresa";
const DESC =
  "Descubra se sua empresa vai pagar mais ou menos imposto com a Reforma Tributária. Kit completo com calculadora, planilhas, guias e bônus em pagamento único.";

const jsonLd = JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Kit Completo Reforma Tributária 2027 — IBS e CBS (${BRAND_NAME})`,
    description: DESC,
    offers: {
      "@type": "Offer",
      price: PRICE_MAIN.toFixed(2),
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
]);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: jsonLd }],
  }),
  component: Index,
});

function Index() {
  useTracking();
  return (
    <>
      <TopBar />
      <main id="conteudo">
        <Hero />
        <NumbersOnScreen />
        <DemoSection />
        <ExplainSection />
        <WhatYouGet />
        <ForWhom />
        <Comparison />
        <BonusStack />
        <OfferBox />
        <Guarantee />
        <HowItWorks />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <StickyCta />
      <Footer />
    </>
  );
}
