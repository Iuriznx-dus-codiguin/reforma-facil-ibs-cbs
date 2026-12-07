import { Quote } from "lucide-react";
import { SHOW_TESTIMONIALS } from "@/config/offer";
import { testimonials } from "@/data/testimonials";
import { Section, SectionTitle } from "./CtaButton";

export function Testimonials() {
  if (!SHOW_TESTIMONIALS || testimonials.length === 0) return null;
  const prints = testimonials.filter((t) => t.screenshot);
  return (
    <Section tone="white">
      <SectionTitle title="O que dizem quem já usou" />
      <ul
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4"
        aria-label="Depoimentos — role para o lado"
      >
        {testimonials.map((t) => (
          <li
            key={t.name + t.text.slice(0, 10)}
            className="w-[85%] shrink-0 snap-start rounded-2xl border border-border bg-card p-6 shadow-soft sm:w-96"
          >
            <Quote className="size-6 text-amber-500" aria-hidden />
            <p className="mt-3">{t.text}</p>
            <div className="mt-4 flex items-center gap-3">
              {t.photo && (
                <img
                  src={t.photo}
                  alt=""
                  loading="lazy"
                  className="size-10 rounded-full object-cover"
                />
              )}
              <div>
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {prints.length > 0 && (
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {prints.map((t) => (
            <img
              key={t.screenshot}
              src={t.screenshot}
              alt={`Conversa de ${t.name}`}
              loading="lazy"
              className="w-full rounded-xl border border-border shadow-soft"
            />
          ))}
        </div>
      )}
    </Section>
  );
}
