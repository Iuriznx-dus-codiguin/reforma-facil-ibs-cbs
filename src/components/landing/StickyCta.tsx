import { useEffect, useState } from "react";
import { BRAND_NAME, CHECKOUT_URL, ENABLE_STICKY_CTA, PRICE_MAIN, brl } from "@/config/offer";
import { useUtm, withUtm } from "@/hooks/useUtm";
import { trackCheckout } from "@/hooks/useTracking";

export function StickyCta() {
  const [pastHero, setPastHero] = useState(false);
  const [offerVisible, setOfferVisible] = useState(false);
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
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 py-3 shadow-soft backdrop-blur transition-transform md:hidden ${show ? "translate-y-0" : "pointer-events-none translate-y-full"}`} aria-hidden={!show}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <p className="truncate font-display text-sm font-bold">Calculadora {BRAND_NAME} · {brl(PRICE_MAIN)}</p>
        <a href={withUtm(CHECKOUT_URL, utm)} tabIndex={show ? 0 : -1} onClick={() => trackCheckout("sticky")} className="rounded-lg bg-cta px-6 py-3 font-extrabold text-cta-foreground shadow-cta">Quero</a>
      </div>
    </div>
  );
}
