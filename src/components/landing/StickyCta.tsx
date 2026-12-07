import { useEffect, useState } from "react";
import { CHECKOUT_URL, ENABLE_STICKY_CTA, brl2 } from "@/config/offer";
import { useOfferPrice } from "@/hooks/useOffer";
import { useUtm, withUtm } from "@/hooks/useUtm";
import { trackCheckout } from "@/hooks/useTracking";

export function StickyCta() {
  const [pastHero, setPastHero] = useState(false);
  const [offerVisible, setOfferVisible] = useState(false);
  const price = useOfferPrice();
  const utm = useUtm();
  useEffect(() => {
    const hero = document.getElementById("hero");
    const offer = document.getElementById("oferta");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setPastHero(!e.isIntersecting);
        if (e.target === offer) setOfferVisible(e.isIntersecting);
      }
    });
    if (hero) io.observe(hero);
    if (offer) io.observe(offer);
    return () => io.disconnect();
  }, []);
  if (!ENABLE_STICKY_CTA) return null;
  const show = pastHero && !offerVisible;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-deep/95 px-4 py-3 shadow-soft backdrop-blur transition-transform md:hidden ${show ? "translate-y-0" : "pointer-events-none translate-y-full"}`}
      aria-hidden={!show}
    >
      <a
        href={withUtm(CHECKOUT_URL, utm)}
        tabIndex={show ? 0 : -1}
        onClick={() => trackCheckout("sticky")}
        className="flex min-h-12 w-full items-center justify-center rounded-full bg-cta px-6 py-3 text-center font-extrabold uppercase text-cta-foreground shadow-cta"
      >
        Quero o kit por {brl2(price)}
      </a>
    </div>
  );
}
