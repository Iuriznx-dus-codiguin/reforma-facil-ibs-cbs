import { describe, expect, it } from "vitest";
import { buildCapiPayload, parseCapiBody } from "@/lib/metaCapi";

const ok = {
  event_name: "Purchase",
  event_id: "3f1c2b9a-4d5e-4f60-9a7b-1c2d3e4f5a6b",
  event_source_url: "https://exemplo.com/obrigado",
  fbp: "fb.1.1700000000000.1234567890",
};

describe("API de Conversões", () => {
  it("aceita um corpo válido e descarta cookies fora do formato", () => {
    expect(parseCapiBody(ok)?.fbp).toBe(ok.fbp);
    expect(parseCapiBody({ ...ok, fbp: "<script>" })?.fbp).toBeUndefined();
  });

  it("recusa evento fora da lista, id curto e URL inválida", () => {
    expect(parseCapiBody({ ...ok, event_name: "Lead" })).toBeNull();
    expect(parseCapiBody({ ...ok, event_id: "x" })).toBeNull();
    expect(parseCapiBody({ ...ok, event_source_url: "javascript:alert(1)" })).toBeNull();
    expect(parseCapiBody(null)).toBeNull();
  });

  it("monta o payload com valor e moeda do servidor e sem dados pessoais", () => {
    const body = parseCapiBody({ ...ok, value: 99999, currency: "USD" });
    const p = buildCapiPayload(body!, { ip: "1.2.3.4", userAgent: "UA", now: 1_700_000_000_000 });
    const ev = p.data[0]!;
    expect(ev.event_time).toBe(1_700_000_000);
    expect(ev.action_source).toBe("website");
    expect(ev.custom_data).toEqual({ currency: "BRL", value: 47 });
    expect(Object.keys(ev.user_data).sort()).toEqual([
      "client_ip_address",
      "client_user_agent",
      "fbp",
    ]);
  });

  it("não envia valor no PageView", () => {
    const body = parseCapiBody({ ...ok, event_name: "PageView" });
    expect(buildCapiPayload(body!, {}).data[0]).not.toHaveProperty("custom_data");
  });
});
