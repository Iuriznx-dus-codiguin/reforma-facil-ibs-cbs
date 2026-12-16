import { createFileRoute } from "@tanstack/react-router";
import { PIXEL_ID } from "@/config/offer";
import { buildCapiPayload, parseCapiBody, permitsCapi } from "@/lib/metaCapi";

const GRAPH_VERSION = "v26.0";
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

/**
 * API de Conversões da Meta: autenticação pela conexão do projeto, somente no servidor.
 * Secret opcional META_TEST_EVENT_CODE envia os eventos para a aba "Testar eventos" do Gerenciador.
 */
export const Route = createFileRoute("/api/meta-capi")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const key = process.env["META_ADS_API_KEY"];
        const gatewayKey = process.env["LOVABLE_API_KEY"];
        if (!PIXEL_ID || !key || !gatewayKey) return json(503, { sent: false, reason: "configuration" });

        // Só aceita chamadas feitas pela própria página.
        const origin = request.headers.get("origin");
        if (!origin || origin !== new URL(request.url).origin) {
          return json(403, { error: "origin" });
        }

        const raw = await request.text();
        if (raw.length > 2000) return json(413, { error: "size" });
        let parsed: unknown;
        try {
          parsed = JSON.parse(raw);
        } catch {
          return json(400, { error: "json" });
        }
        const body = parseCapiBody(parsed);
        if (!body) return json(400, { error: "invalid" });
        if (new URL(body.event_source_url).origin !== origin) return json(403, { error: "source" });
        if (!permitsCapi(body, request.headers.get("cf-ipcountry"), request.headers.get("sec-gpc"))) {
          return json(200, { sent: false, reason: "consent" });
        }
        if (body.event_name !== "InitiateCheckout" && body.event_name !== "Purchase") {
          return json(200, { sent: false, reason: "browser_only" });
        }

        const ip =
          request.headers.get("cf-connecting-ip") ??
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          undefined;
        const payload = buildCapiPayload(body, {
          ip,
          userAgent: request.headers.get("user-agent") ?? undefined,
          testEventCode: process.env["META_TEST_EVENT_CODE"] || undefined,
        });

        try {
          const res = await fetch(
            `https://connector-gateway.lovable.dev/meta_ads/${GRAPH_VERSION}/${PIXEL_ID}/events`,
            {
              method: "POST",
              headers: { "content-type": "application/json", Authorization: `Bearer ${gatewayKey}`, "X-Connection-Api-Key": key },
              body: JSON.stringify(payload),
            },
          );
          if (!res.ok) {
            console.error("Meta CAPI recusou o evento", res.status, body.event_name);
            return json(502, { sent: false });
          }
          const result = await res.json() as { events_received?: number };
          if (!result.events_received) return json(502, { sent: false });
          return json(200, { sent: true });
        } catch {
          console.error("Meta CAPI indisponível", body.event_name);
          return json(502, { sent: false });
        }
      },
    },
  },
});
