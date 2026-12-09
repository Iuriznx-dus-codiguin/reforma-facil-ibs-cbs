// Configuração comercial da página. Altere aqui; nenhum outro arquivo precisa mudar.
export const BRAND_NAME = "Reforma Fácil";

// Preços da caixa da oferta e da barra fixa do celular
export const PRICE_MAIN = 47;
export const OLD_PRICE = 197;
export const PRICE_AFTER_PROMO = 47;
// Texto de parcelamento exibido na caixa da oferta. Ajuste ao que o seu checkout calcular.
export const INSTALLMENTS_TEXT = "ou 6x de R$ 8,82";

// Preços da barra de topo e do hero (pedido original: "de R$ 197 por R$ 47")
export const LAUNCH_PRICE = PRICE_MAIN;
export const LAUNCH_ANCHOR_PRICE = OLD_PRICE;
// Cronômetro usa PROMO_END_ISO em toda a página; não há urgência que reinicia por visitante.

export const PROMO_END_ISO = "2026-12-31T23:59:59-03:00";
export const GUARANTEE_DAYS = 7;
// Cronômetro da oferta: minutos a partir da primeira visita do navegador (não reinicia ao recarregar)
export const TIMER_MINUTES = 15;
export const VAGAS_RESTANTES: number | null = null;
export const SALES_COUNT: number | null = null;

// ===== IMAGENS E VÍDEO =====
// URL de uma imagem real do produto (colagem). Vazio: usa o mockup em HTML/CSS.
export const PRODUCT_IMAGE_URL = "";
// Vídeo de vendas (mp4/webm ou link de embed do YouTube/Vimeo). Vazio: não mostra vídeo no hero.
export const VIDEO_URL = "";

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
// ID do Pixel da Meta (Facebook/Instagram). A API de Conversões usa o mesmo ID; o token fica só no servidor (secret META_CAPI_TOKEN).
export const PIXEL_ID = "2610279949486134";
// ID do Google Analytics 4 (G-XXXXXXX)
export const GA_ID = "";

// ===== ORDER BUMP ===== (único bump; fica na tela de pagamento do checkout, o link é só de referência)
export const BUMP_VITALICIO_URL = ""; // Acesso Vitalício, R$ 19,90

// ===== UPSELLS PÓS-COMPRA ===== (links de aceite com um clique, gerados na plataforma de checkout)
// Sequência: combo > split > planejamento > classificação > checklist > comparador > /obrigado
export const UPSELL_COMBO_URL = ""; // Combo PRO, R$ 47
export const UPSELL_SPLIT_URL = ""; // Simulador de Split Payment, R$ 26
export const UPSELL_PLANEJAMENTO_URL = ""; // Simulador de Planejamento Tributário, R$ 12
export const UPSELL_CLASSIFICACAO_URL = ""; // Classificação Tributária, R$ 26
export const UPSELL_CHECKLIST_URL = ""; // Checklist de Adequação, R$ 9,90
export const UPSELL_COMPARADOR_URL = ""; // Comparador Tributário, R$ 14,90
export const UPSELL_PRICES = {
  combo: 47,
  split: 26,
  planejamento: 12,
  classificacao: 26,
  checklist: 9.9,
  comparador: 14.9,
};
export const UPSELL_SEPARATE_TOTAL = 64; // soma dos três módulos avulsos (26 + 12 + 26)
// Planilha principal para baixar na página /obrigado (link da plataforma de entrega)
export const SPREADSHEET_URL = "";

// ===== LIGA / DESLIGA =====
export const SHOW_COUNTDOWN = true;
export const SHOW_OLD_PRICE = true;
export const SHOW_TESTIMONIALS = true;
export const SHOW_BONUS_VALUES = true; // "Valor: R$ X" riscado nos cartões de bônus
export const ENABLE_COMBO_PRO = true; // começa a sequência pós-compra pelo Combo PRO
export const ENABLE_STICKY_CTA = true;

// Valor de cada bônus, exibido como "Valor: R$ X GRÁTIS". Use os valores que você pratica ao vender o item separado.
export const BONUS_VALUES = { formador: 97, guia: 47, manual: 37, mapaMental: 47 };

export const UPDATED_AT = "09/12/2026";

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: n % 1 ? 2 : 0,
  });
export const brl2 = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// false: sem aviso automático; pixels bloqueados nas regiões de consentimento.
export const SHOW_CONSENT_BANNER = false;

export function effectivePrice(now: number) {
  return now >= Date.parse(PROMO_END_ISO) ? PRICE_AFTER_PROMO : PRICE_MAIN;
}
