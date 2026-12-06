import { Link } from "@tanstack/react-router";
import { BRAND_NAME, SUPPORT_EMAIL, UPDATED_AT, WHATSAPP_URL } from "@/config/offer";

export function Footer() {
  return (
    <footer className="bg-navy px-4 pb-28 pt-12 text-sm text-navy-foreground/80 md:pb-12">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-lg font-extrabold text-navy-foreground">{BRAND_NAME}</p>
        <nav className="mt-4 flex flex-wrap gap-x-6 gap-y-2" aria-label="Rodapé">
          <Link to="/privacidade" className="underline-offset-4 hover:underline">Privacidade</Link>
          <Link to="/termos" className="underline-offset-4 hover:underline">Termos de uso</Link>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="underline-offset-4 hover:underline">{SUPPORT_EMAIL}</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">WhatsApp</a>
        </nav>
        <p className="mt-6 max-w-4xl text-xs leading-relaxed">Conteúdo educativo e informativo. Este produto não constitui consultoria jurídica, contábil ou tributária e não substitui a orientação de um contador. Os resultados são simulações baseadas em premissas e variam conforme cada empresa. Não temos vínculo com a Receita Federal, o Comitê Gestor do IBS ou qualquer órgão do governo. Legislação e alíquotas considerados até {UPDATED_AT}.</p>
        <p className="mt-4 text-xs">© 2026 {BRAND_NAME}</p>
      </div>
    </footer>
  );
}
