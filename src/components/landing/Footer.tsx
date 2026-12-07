import { Link } from "@tanstack/react-router";
import { BRAND_NAME, SUPPORT_EMAIL, UPDATED_AT, WHATSAPP_URL } from "@/config/offer";

export function Footer() {
  return (
    <footer className="bg-navy-deep px-4 pb-28 pt-10 text-sm text-navy-foreground/80 md:pb-10">
      <div className="mx-auto max-w-6xl text-center">
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Rodapé">
          <Link to="/privacidade" className="underline-offset-4 hover:underline">
            Privacidade
          </Link>
          <Link to="/termos" className="underline-offset-4 hover:underline">
            Termos de uso
          </Link>
          {SUPPORT_EMAIL && (
            <a href={`mailto:${SUPPORT_EMAIL}`} className="underline-offset-4 hover:underline">
              {SUPPORT_EMAIL}
            </a>
          )}
          {WHATSAPP_URL && (
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              WhatsApp
            </a>
          )}
        </nav>
        <p className="mx-auto mt-5 max-w-3xl text-xs leading-relaxed">
          Conteúdo informativo e simulações, sem caráter de consultoria. Não substitui seu contador
          e não tem vínculo com órgãos do governo. Dados até {UPDATED_AT}.
        </p>
        <p className="mt-3 text-xs">© 2026 {BRAND_NAME}</p>
      </div>
    </footer>
  );
}
