import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/landing/TopBar";
import { Hero } from "@/components/landing/Hero";
import { PainSection } from "@/components/landing/PainSection";
import { ImpactTable } from "@/components/landing/ImpactTable";
import { WhatYouGet } from "@/components/landing/WhatYouGet";
import { BonusStack } from "@/components/landing/BonusStack";
import { Testimonials } from "@/components/landing/Testimonials";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ForWhom } from "@/components/landing/ForWhom";
import { OfferBox } from "@/components/landing/OfferBox";
import { Guarantee } from "@/components/landing/Guarantee";
import { Credibility } from "@/components/landing/Credibility";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { StickyCta } from "@/components/landing/StickyCta";
import { Footer } from "@/components/landing/Footer";
import { useTracking } from "@/hooks/useTracking";
import { Brand } from "@/components/landing/Brand";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Kit Completo Reforma Fácil — IBS e CBS" },
    { name: "description", content: "Veja o impacto da Reforma Tributária na sua empresa de 2026 a 2033. Planilha Excel, calculadora online e guias, em pagamento único." },
    { property: "og:title", content: "Reforma Fácil — descubra o número da sua empresa" },
    { property: "og:description", content: "Simule IBS e CBS ano a ano com o kit completo Reforma Fácil." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  useTracking();
  return <>
    <TopBar />
    <nav className="brand-nav" aria-label="Navegação principal"><Brand /><span>Planeje hoje. Decida com números.</span><a href="#oferta">Conhecer o kit <span aria-hidden>↗</span></a></nav>
    <main id="conteudo">
      <Hero /><PainSection /><ImpactTable /><WhatYouGet /><BonusStack /><Testimonials />
      <HowItWorks /><ForWhom /><OfferBox /><Guarantee /><Credibility /><Faq /><FinalCta />
    </main>
    <StickyCta /><Footer />
  </>;
}
