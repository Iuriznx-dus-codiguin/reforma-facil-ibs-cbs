import { useEffect } from "react";
import { GA_ID, PIXEL_ID, PRICE_MAIN } from "@/config/offer";

type W = Window & {
  fbq?: (...a: unknown[]) => void;
  gtag?: (...a: unknown[]) => void;
  dataLayer?: unknown[];
  _fbq?: unknown;
};

function load(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/** Carrega Pixel e GA4 quando os IDs estão configurados. */
export function useTracking() {
  useEffect(() => {
    const w = window as W;
    if (PIXEL_ID && !w.fbq) {
      const q: unknown[] = [];
      const fbq = (...a: unknown[]) => q.push(a);
      Object.assign(fbq, { queue: q, loaded: true, version: "2.0", push: fbq });
      w.fbq = fbq;
      w._fbq = fbq;
      load("https://connect.facebook.net/en_US/fbevents.js");
      w.fbq("init", PIXEL_ID);
      w.fbq("track", "PageView");
    }
    if (GA_ID && !w.gtag) {
      w.dataLayer = w.dataLayer ?? [];
      w.gtag = (...a: unknown[]) => {
        w.dataLayer?.push(a);
      };
      load(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
      w.gtag("js", new Date());
      w.gtag("config", GA_ID);
    }
    // ViewContent quando o visitante passa de 50% da página (uma vez por visita)
    let sent = false;
    const onScroll = () => {
      if (sent) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.5) {
        sent = true;
        w.fbq?.("track", "ViewContent", {
          value: PRICE_MAIN,
          currency: "BRL",
          content_name: "Kit Completo Reforma Tributária 2027",
        });
        w.gtag?.("event", "view_item", { value: PRICE_MAIN, currency: "BRL" });
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

export function trackCheckout(location: string) {
  const w = window as W;
  w.fbq?.("track", "InitiateCheckout", { value: PRICE_MAIN, currency: "BRL" });
  w.gtag?.("event", "begin_checkout", {
    value: PRICE_MAIN,
    currency: "BRL",
    cta_location: location,
  });
}

/** Compra concluída (página /obrigado). Dispara uma única vez por navegador, para não duplicar em recargas. */
export function trackPurchase() {
  try {
    if (sessionStorage.getItem("rf_purchase_sent")) return;
    sessionStorage.setItem("rf_purchase_sent", "1");
  } catch {
    /* sessionStorage indisponível: segue sem a trava */
  }
  const w = window as W;
  w.fbq?.("track", "Purchase", { value: PRICE_MAIN, currency: "BRL" });
  w.gtag?.("event", "purchase", { value: PRICE_MAIN, currency: "BRL" });
}
