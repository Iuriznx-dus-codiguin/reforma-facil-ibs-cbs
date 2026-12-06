import { CheckCircle2, XCircle } from "lucide-react";
import { Section, SectionTitle } from "./CtaButton";

const yes = ["Donos de pequenas e médias empresas", "Contadores e consultores", "Profissionais liberais e autônomos", "Quem precisa rever preço e contrato"];
const no = ["Quem espera parecer contábil ou jurídico", "Empresas que exigem cálculo auditado", "Quem quer só teoria"];

export function ForWhom() {
  return (
    <Section tone="surface">
      <SectionTitle title="Para quem é" />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl bg-card p-6 shadow-soft">
          <h3 className="text-lg font-bold">É para você se é</h3>
          <ul className="mt-4 space-y-3">{yes.map((y) => <li key={y} className="flex gap-2"><CheckCircle2 className="size-5 shrink-0 text-down" aria-hidden />{y}</li>)}</ul>
        </div>
        <div className="rounded-2xl bg-card p-6 shadow-soft">
          <h3 className="text-lg font-bold">Não é para</h3>
          <ul className="mt-4 space-y-3">{no.map((y) => <li key={y} className="flex gap-2"><XCircle className="size-5 shrink-0 text-muted-foreground" aria-hidden />{y}</li>)}</ul>
        </div>
      </div>
    </Section>
  );
}
