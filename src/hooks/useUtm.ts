import { useEffect, useState } from "react";

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck", "fbclid", "gclid"];

/** Guarda os parâmetros de campanha e os repassa ao link do checkout. */
export function useUtm() {
  const [params, setParams] = useState<Record<string, string>>({});
  useEffect(() => {
    const url = new URLSearchParams(window.location.search);
    const stored: Record<string, string> = JSON.parse(sessionStorage.getItem("rf_utm") ?? "{}");
    for (const k of KEYS) {
      const v = url.get(k);
      if (v) stored[k] = v;
    }
    sessionStorage.setItem("rf_utm", JSON.stringify(stored));
    setParams(stored);
  }, []);
  return params;
}

export function withUtm(base: string, params: Record<string, string>) {
  try {
    const u = new URL(base);
    for (const [k, v] of Object.entries(params)) if (!u.searchParams.has(k)) u.searchParams.set(k, v);
    return u.toString();
  } catch {
    return base;
  }
}
