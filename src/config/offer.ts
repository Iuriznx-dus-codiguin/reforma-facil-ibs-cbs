// Configuração comercial da página. Altere aqui; nenhum outro arquivo precisa mudar.
export const BRAND_NAME = "Reforma Fácil";

// Preços da caixa da oferta e da barra fixa do celular
export const PRICE_MAIN = 47;
export const OLD_PRICE = 197;
export const PRICE_AFTER_PROMO = 47;

// Preços da barra de topo e do hero (pedido original: "de R$ 197 por R$ 47")
export const LAUNCH_PRICE = PRICE_MAIN;
export const LAUNCH_ANCHOR_PRICE = OLD_PRICE;
// Cronômetro usa PROMO_END_ISO em toda a página; não há urgência que reinicia por visitante.

export const PROMO_END_ISO = "2026-12-31T23:59:59-03:00";
export const GUARANTEE_DAYS = 7;
export const VAGAS_RESTANTES: number | null = null;
export const SALES_COUNT: number | null = null;

// ===== LINKS =====
// Link do checkout principal (Hotmart, Kiwify, Eduzz...). TROQUE PELO SEU.
export const CHECKOUT_URL = "";
// Link do WhatsApp de suporte, formato https://wa.me/55DDDNUMERO
export const WHATSAPP_URL = "";
// E-mail de suporte exibido no rodapé e nas páginas legais
export const SUPPORT_EMAIL = "";
// Endereço da calculadora online (entregue ao comprador)
export const APP_URL = "";

// ===== RASTREAMENTO ===== (deixe "" para desligar)
// ID do Pixel da Meta (Facebook/Instagram)
export const PIXEL_ID = "";
// ID do Google Analytics 4 (G-XXXXXXX)
export const GA_ID = "";

// ===== UPSELLS / ORDER BUMPS ===== (configurados no próprio checkout; links opcionais)
export const UPSELL_VITALICIO_URL = ""; // Acesso Vitalício, R$ 19,90
export const UPSELL_CHECKLIST_URL = ""; // Checklist de Adequação, R$ 9,90
export const UPSELL_COMPARADOR_URL = ""; // Comparador Tributário, R$ 14,90

// ===== LIGA / DESLIGA =====
export const SHOW_COUNTDOWN = true;
export const SHOW_OLD_PRICE = true;
export const SHOW_TESTIMONIALS = true;
export const SHOW_REFERENCE_VALUES = true;
export const ENABLE_COMBO_PRO = true; // mostra o aviso dos adicionais na caixa da oferta
export const ENABLE_STICKY_CTA = true;

export const UPDATED_AT = "06/12/2026";

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: n % 1 ? 2 : 0 });
export const brl2 = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// false: sem aviso automático; pixels bloqueados nas regiões de consentimento.
export const SHOW_CONSENT_BANNER = false;

export function effectivePrice(now: number) {
  return now >= Date.parse(PROMO_END_ISO) ? PRICE_AFTER_PROMO : PRICE_MAIN;
}
