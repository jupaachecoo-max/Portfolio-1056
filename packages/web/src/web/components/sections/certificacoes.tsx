import { Award } from "lucide-react";
import { SectionHeading } from "./section-heading";

const CERTIFICADOS = [
  { title: "Programador Front-End", org: "Firjan SENAI" },
  { title: "UX/UI Designer do Zero", org: "Bora na Tech" },
  { title: "User Experience", org: "FIAP" },
  { title: "Crie seu Primeiro Protótipo do Zero com IA", org: "EBAC" },
  { title: "NLW Pocket | Fullstack", org: "Rocketseat" },
  { title: "Technical Support Fundamentals", org: "Google" },
];

export function Certificacoes() {
  return (
    <section
      id="certificacoes"
      className="border-t-2 border-ink/80 bg-paper/40 px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          label="Certificações"
          title="Formação contínua."
          subtitle="Cursos e certificações que sustentam minha base em design, desenvolvimento e IA."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICADOS.map((c, i) => (
            <div
              key={c.title}
              className={`reveal hard hard-lift flex flex-col justify-between gap-6 p-5 ${
                i % 3 === 1 ? "bg-lilac" : "bg-cream"
              }`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <Award className="size-6 shrink-0 text-orange" />
                <span className="font-mono text-[10px] tracking-[0.18em] text-olive-soft uppercase">
                  0{i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl leading-tight text-olive">{c.title}</h3>
                <p className="mt-2 border-t-2 border-ink/25 pt-2 font-mono text-[11px] tracking-[0.16em] text-olive-soft uppercase">
                  {c.org}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
