import { useEffect, useState } from "react";
import { PRICE_MAIN, PROMO_END_ISO, effectivePrice } from "@/config/offer";
export function useOfferPrice() {
  const [price, setPrice] = useState(PRICE_MAIN);
  useEffect(() => {
    const tick = () => setPrice(effectivePrice(Date.now()));
    tick();
    const wait = Date.parse(PROMO_END_ISO) - Date.now();
    if (wait <= 0) return;
    // Verificação periódica evita limite de timeout de ~24 dias.
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return price;
}
