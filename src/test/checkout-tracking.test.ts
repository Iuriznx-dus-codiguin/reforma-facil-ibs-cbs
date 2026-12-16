import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { initializePixel, metaEvent } from "@/hooks/useTracking";
import { buildCapiPayload, parseCapiBody, permitsCapi } from "@/lib/metaCapi";

vi.mock("@/lib/consent", () => ({ canTrack: vi.fn(), readChoice: vi.fn(), onConsentChange: vi.fn() }));
import { canTrack, readChoice } from "@/lib/consent";
type Pixel = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[][] };
const w = window as Window & { fbq?: Pixel; _fbq?: Pixel };

beforeEach(() => {
  delete w.fbq;
  delete w._fbq;
  vi.mocked(canTrack).mockResolvedValue(true);
  vi.mocked(readChoice).mockReturnValue("granted");
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}")));
});
afterEach(() => { vi.unstubAllGlobals(); vi.clearAllMocks(); });

describe("Identidade de InitiateCheckout", () => {
  it("preserva exatamente o eventID do Pixel até data[0].event_id", async () => {
    const pixel = vi.fn<(...args: any[]) => void>();
    w.fbq = pixel;
    await metaEvent("InitiateCheckout", { value: 47, currency: "BRL" });
    const call = pixel.mock.calls[0]!;
    const raw = JSON.parse(vi.mocked(fetch).mock.calls[0]![1]!.body as string);
    const body = parseCapiBody(raw)!;
    expect(call[1]).toBe("InitiateCheckout");
    expect(body.event_id).toBe(call[3].eventID);
    expect(buildCapiPayload(body, {}).data[0]).toMatchObject({ event_name: "InitiateCheckout", event_id: call[3].eventID });
  });
  it("cria identificadores diferentes para ações diferentes", async () => {
    const pixel = vi.fn<(...args: any[]) => void>(); w.fbq = pixel;
    await metaEvent("InitiateCheckout");
    await metaEvent("InitiateCheckout");
    expect(pixel.mock.calls[0]![3].eventID).not.toBe(pixel.mock.calls[1]![3].eventID);
  });
  it("mantém o identificador ao remontar a mesma carga", () => {
    const body = { event_name: "InitiateCheckout" as const, event_id: "checkout-id-12345", event_source_url: "https://exemplo.com/" };
    expect(buildCapiPayload(body, {}).data[0]!.event_id).toBe(body.event_id);
    expect(buildCapiPayload(body, {}).data[0]!.event_id).toBe(body.event_id);
  });
  it("recusa identificador ausente, vazio ou inválido", () => {
    const raw = { event_name: "InitiateCheckout", event_source_url: "https://exemplo.com/" };
    for (const event_id of [undefined, "", "x", "<script>"]) expect(parseCapiBody({ ...raw, event_id })).toBeNull();
  });
  it("encaminha chamadas ao SDK depois que callMethod fica disponível", () => {
    initializePixel();
    w.fbq!("track", "InitiateCheckout", {}, { eventID: "before-sdk" });
    expect(w.fbq!.queue).toContainEqual(["track", "InitiateCheckout", {}, { eventID: "before-sdk" }]);
    const sdk = vi.fn<(...args: any[]) => void>(); w.fbq!.callMethod = sdk;
    w.fbq!("track", "InitiateCheckout", {}, { eventID: "after-sdk" });
    expect(sdk).toHaveBeenCalledWith("track", "InitiateCheckout", {}, { eventID: "after-sdk" });
  });
  it("não envia nenhum dos dois caminhos após recusa", async () => {
    const pixel = vi.fn<(...args: any[]) => void>(); w.fbq = pixel;
    vi.mocked(canTrack).mockResolvedValue(false);
    vi.mocked(readChoice).mockReturnValue("denied");
    await metaEvent("InitiateCheckout");
    expect(pixel).not.toHaveBeenCalled(); expect(fetch).not.toHaveBeenCalled();
  });
  it("não envia PageView nem ViewContent pelo servidor", async () => {
    w.fbq = vi.fn<(...args: any[]) => void>();
    await metaEvent("PageView"); await metaEvent("ViewContent");
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("Permissão no servidor", () => {
  const body = { event_name: "InitiateCheckout" as const, event_id: "checkout-id-12345", event_source_url: "https://exemplo.com/" };
  it("recusa opt-out e GPC mesmo com uma autorização anterior", () => {
    expect(permitsCapi({ ...body, advertising_choice: "denied" }, "BR", null)).toBe(false);
    expect(permitsCapi({ ...body, advertising_choice: "granted" }, "BR", "1")).toBe(false);
  });
  it("exige autorização em regiões de consentimento e geografia desconhecida", () => {
    expect(permitsCapi({ ...body, advertising_choice: "regional" }, "PT", null)).toBe(false);
    expect(permitsCapi({ ...body, advertising_choice: "regional" }, null, null)).toBe(false);
    expect(permitsCapi({ ...body, advertising_choice: "regional" }, "BR", null)).toBe(true);
    expect(permitsCapi({ ...body, advertising_choice: "granted" }, "PT", null)).toBe(true);
  });
});
