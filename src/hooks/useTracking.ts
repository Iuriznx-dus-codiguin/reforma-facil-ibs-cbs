import { useEffect } from "react";
import { GA_ID, PIXEL_ID, PRICE_MAIN } from "@/config/offer";
import type { CapiEvent } from "@/lib/metaCapi";
import { canTrack, onConsentChange, readChoice } from "@/lib/consent";

type Pixel = ((...a: unknown[]) => void) & {
  callMethod?: (...a: unknown[]) => void;
  queue?: unknown[][];
};
type W = Window & {
  fbq?: Pixel;
  gtag?: (...a: unknown[]) => void;
  dataLayer?: unknown[];
  _fbq?: Pixel;
};

function load(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;

function cookie(name: string): string | undefined {
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

/** Cookie _fbc, ou o equivalente montado a partir do fbclid da URL. */
function readFbc(): string | undefined {
  const saved = cookie("_fbc");
  if (saved) return saved;
  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  return fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined;
}

/**
 * Dispara o evento no Pixel (navegador) e na API de Conversões (servidor) com o mesmo
 * event_id, para a Meta contar uma vez só.
 */
/** Uses the same event identity on both transports, never regenerating it for the server. */
export async function metaEvent(name: CapiEvent, custom?: Record<string, unknown>) {
  if (!PIXEL_ID || !(await canTrack("advertising"))) return;
  if (readChoice("advertising") === "denied") return;
  const w = window as W;
  initializePixel(w);
  const eventId = newId();
  w.fbq?.("track", name, custom ?? {}, { eventID: eventId });
  // Non-conversion page and content views stay on the browser Pixel.
  if (name === "PageView" || name === "ViewContent") return;
  const source = new URL(window.location.href);
  source.search = "";
  source.hash = "";
  try {
    await fetch("/api/meta-capi", {
      method: "POST",
      headers: { "content-type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        event_name: name,
        event_id: eventId,
        event_source_url: source.href.slice(0, 500),
        advertising_choice: readChoice("advertising") ?? "regional",
        fbp: cookie("_fbp"),
        fbc: readFbc(),
      }),
    });
  } catch {
    /* Browser event remains available when the server cannot be reached. */
  }
}

export function initializePixel(w: W = window as W) {
  if (w.fbq) return;
  const fbq: Pixel = (...args) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue?.push(args);
  };
  Object.assign(fbq, { queue: [], loaded: true, version: "2.0", push: fbq });
  w.fbq = fbq;
  w._fbq = fbq;
  load("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", PIXEL_ID, {}, { agent: "lovable" });
}

/** Carrega Pixel e GA4 quando os IDs estão configurados e envia o PageView. */
export function useTracking() {
  useEffect(() => {
    const w = window as W;
    let pageViewSent = false;
    let disposed = false;
    const syncPixel = async () => {
      const allowed = await canTrack("advertising");
      if (disposed) return;
      if (!allowed) {
        w.fbq?.("consent", "revoke");
        return;
      }
      initializePixel(w);
      w.fbq?.("consent", "grant");
      if (!pageViewSent) {
        pageViewSent = true;
        void metaEvent("PageView");
      }
    };
    void syncPixel();
    const unsubscribe = onConsentChange(() => void syncPixel());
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
        metaEvent("ViewContent", {
          value: PRICE_MAIN,
          currency: "BRL",
          content_name: "Kit Completo Reforma Tributária 2027",
        });
        w.gtag?.("event", "view_item", { value: PRICE_MAIN, currency: "BRL" });
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      disposed = true;
      unsubscribe();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}

export function trackCheckout(location: string) {
  const w = window as W;
  metaEvent("InitiateCheckout", { value: PRICE_MAIN, currency: "BRL" });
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
  metaEvent("Purchase", { value: PRICE_MAIN, currency: "BRL" });
  w.gtag?.("event", "purchase", { value: PRICE_MAIN, currency: "BRL" });
}
