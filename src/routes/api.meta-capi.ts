import { createFileRoute } from "@tanstack/react-router";
import { PIXEL_ID } from "@/config/offer";
import { buildCapiPayload, parseCapiBody } from "@/lib/metaCapi";

const GRAPH_VERSION = "v21.0";
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

/**
 * API de Conversões da Meta (servidor). O token vem do secret META_CAPI_TOKEN e nunca vai ao navegador.
 * Secret opcional META_TEST_EVENT_CODE envia os eventos para a aba "Testar eventos" do Gerenciador.
 */
export const Route = createFileRoute("/api/meta-capi")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = process.env["META_CAPI_TOKEN"];
        if (!PIXEL_ID || !token) return json(200, { sent: false });

        // Só aceita chamadas feitas pela própria página.
        const origin = request.headers.get("origin");
        if (origin && new URL(origin).host !== new URL(request.url).host) {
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
            `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events`,
            {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ ...payload, access_token: token }),
            },
          );
          if (!res.ok) {
            console.error("Meta CAPI recusou o evento", res.status, body.event_name);
            return json(502, { sent: false });
          }
          return json(200, { sent: true });
        } catch {
          console.error("Meta CAPI indisponível", body.event_name);
          return json(502, { sent: false });
        }
      },
    },
  },
});
