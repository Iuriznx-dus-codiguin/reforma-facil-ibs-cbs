import { PRICE_MAIN } from "@/config/offer";

/** Eventos aceitos pela rota /api/meta-capi. Qualquer outro nome é recusado. */
export const CAPI_EVENTS = ["PageView", "ViewContent", "InitiateCheckout", "Purchase"] as const;
export type CapiEvent = (typeof CAPI_EVENTS)[number];

export type CapiClientBody = {
  event_name: CapiEvent;
  event_id: string;
  event_source_url: string;
  advertising_choice?: "granted" | "denied" | "regional" | undefined;
  fbp?: string | undefined;
  fbc?: string | undefined;
};

const ID_RE = /^[\w.-]{8,64}$/;
const FBP_RE = /^fb\.\d\.\d{10,13}\.[\w-]{1,40}$/;
const FBC_RE = /^fb\.\d\.\d{10,13}\.[\w-]{1,200}$/;

/** Valida o corpo enviado pelo navegador. Devolve null quando algo estiver fora do esperado. */
export function parseCapiBody(raw: unknown): CapiClientBody | null {
  if (typeof raw !== "object" || raw === null) return null;
  const b = raw as Partial<Record<keyof CapiClientBody, unknown>>;
  const name = b.event_name;
  if (typeof name !== "string" || !(CAPI_EVENTS as readonly string[]).includes(name)) return null;
  if (typeof b.event_id !== "string" || !ID_RE.test(b.event_id)) return null;
  if (typeof b.event_source_url !== "string" || b.event_source_url.length > 500) return null;
  try {
    const u = new URL(b.event_source_url);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  } catch {
    return null;
  }
  const fbp = typeof b.fbp === "string" && FBP_RE.test(b.fbp) ? b.fbp : undefined;
  const fbc = typeof b.fbc === "string" && FBC_RE.test(b.fbc) ? b.fbc : undefined;
  return {
    event_name: name as CapiEvent,
    event_id: b.event_id,
    event_source_url: b.event_source_url,
    advertising_choice: b.advertising_choice === "granted" || b.advertising_choice === "denied" || b.advertising_choice === "regional" ? b.advertising_choice : undefined,
    fbp,
    fbc,
  };
}

/**
 * Monta o payload da API de Conversões. Valor e moeda vêm da configuração do servidor,
 * nunca do navegador, e nenhum dado pessoal é enviado além de IP, user agent e cookies da Meta.
 */
export function buildCapiPayload(
  body: CapiClientBody,
  ctx: {
    ip?: string | undefined;
    userAgent?: string | undefined;
    now?: number | undefined;
    testEventCode?: string | undefined;
  },
) {
  const withValue = body.event_name !== "PageView";
  const user_data: {
    client_ip_address?: string;
    client_user_agent?: string;
    fbp?: string;
    fbc?: string;
  } = {};
  if (ctx.ip) user_data.client_ip_address = ctx.ip;
  if (ctx.userAgent) user_data.client_user_agent = ctx.userAgent;
  if (body.fbp) user_data.fbp = body.fbp;
  if (body.fbc) user_data.fbc = body.fbc;
  return {
    partner_agent: "lovable",
    data: [
      {
        event_name: body.event_name,
        event_time: Math.floor((ctx.now ?? Date.now()) / 1000),
        event_id: body.event_id,
        event_source_url: body.event_source_url,
        action_source: "website",
        user_data,
        ...(withValue ? { custom_data: { currency: "BRL", value: PRICE_MAIN } } : {}),
      },
    ],
    ...(ctx.testEventCode ? { test_event_code: ctx.testEventCode } : {}),
  };
}

/** Fail closed when geography is unknown; an explicit refusal always wins. */
export function permitsCapi(body: CapiClientBody, country: string | null, gpc: string | null) {
  if (gpc === "1" || body.advertising_choice === "denied") return false;
  if (body.advertising_choice === "granted") return true;
  const regions = "AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE,IS,LI,NO,GB,CH,RE,GP,MQ,GF,YT,MF,AX,CA".split(",");
  return body.advertising_choice === "regional" && !!country && /^[A-Z]{2}$/.test(country) && country !== "XX" && country !== "T1" && !regions.includes(country);
}
