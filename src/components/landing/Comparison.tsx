import { Check, X } from "lucide-react";
import { CtaButton, Section, SectionTitle } from "./CtaButton";

const rows = [
  "Comparativo antes e depois",
  "Todos os 5 regimes",
  "Créditos e redução de alíquotas",
  "Resultado em segundos",
  "Você mesmo atualiza os cenários",
];
const regimes = ["MEI", "Simples Nacional", "Lucro Presumido", "Lucro Real", "Pessoa Física"];
const setores = [
  "Comércio",
  "Serviços",
  "Indústria",
  "Tecnologia",
  "Saúde",
  "Educação",
  "Agronegócio",
];

export function Comparison() {
  return (
    <Section tone="surface">
      <SectionTitle
        title={
          <>
            Kit Completo <span className="text-down">vs.</span> fazer na mão
          </>
        }
        subtitle="Por que uma ferramenta pronta economiza tempo e evita erros."
      />
      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <table className="w-full table-fixed border-collapse text-xs sm:text-base">
          <thead>
            <tr className="text-center font-display text-xs font-bold sm:text-sm">
              <th scope="col" className="w-[38%] p-2 text-left sm:p-4">
                <span className="sr-only">Recurso</span>
              </th>
              <th scope="col" className="p-2 sm:p-4">
                Na mão
              </th>
              <th scope="col" className="p-2 sm:p-4">
                Consultoria
              </th>
              <th scope="col" className="bg-highlight p-2 text-navy sm:p-4">
                Reforma Fácil
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r} className="border-t border-border">
                <th scope="row" className="p-2 text-left font-medium sm:p-4">
                  {r}
                </th>
                <td className="p-2 text-center sm:p-4">
                  <X className="mx-auto size-5 text-muted-foreground/60" aria-label="Não" />
                </td>
                <td className="p-2 text-center sm:p-4">
                  <X className="mx-auto size-5 text-muted-foreground/60" aria-label="Não" />
                </td>
                <td className="bg-highlight/15 p-2 text-center sm:p-4">
                  <Check className="mx-auto size-5 text-down" aria-label="Sim" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-12 text-center font-display text-xl font-extrabold">
        Feita para o seu caso
      </h3>
      <ul className="mt-5 flex flex-wrap justify-center gap-2">
        {regimes.map((x) => (
          <li
            key={x}
            className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground"
          >
            {x}
          </li>
        ))}
      </ul>
      <ul className="mt-3 flex flex-wrap justify-center gap-2">
        {setores.map((x) => (
          <li
            key={x}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
          >
            {x}
          </li>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <CtaButton label="Quero o kit completo" location="comparison" />
      </div>
    </Section>
  );
}
