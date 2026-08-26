import { Sparkles, Code2, Brain } from "lucide-react";
import { SectionHeading } from "./section-heading";

const PILARES = [
  {
    icon: Sparkles,
    title: "UX/UI Design",
    text: "Pesquisa, fluxos e interfaces pensadas a partir das necessidades reais das pessoas.",
    bg: "bg-lilac",
  },
  {
    icon: Code2,
    title: "Front-End",
    text: "Transformo protótipos em interfaces funcionais, responsivas e acessíveis.",
    bg: "bg-paper",
  },
  {
    icon: Brain,
    title: "Inteligência Artificial",
    text: "Uso IA para ampliar criatividade, produtividade e resolução de problemas.",
    bg: "bg-orange text-cream",
  },
];

export function Sobre() {
  return (
    <section id="sobre" className="border-t-2 border-ink/80 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" label="Sobre mim" title="Curiosa por design, movida por tecnologia." />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="reveal space-y-5 text-[15px] leading-relaxed text-olive-soft">
            <p>
              Minha trajetória une duas áreas que despertam minha curiosidade: design e tecnologia.
              No UX/UI, busco compreender as necessidades das pessoas para criar experiências mais
              intuitivas e acessíveis. No Front-End, transformo essas ideias em interfaces
              funcionais e responsivas.
            </p>
            <p>
              Também exploro a Inteligência Artificial como ferramenta para ampliar minha
              criatividade, produtividade e capacidade de resolver problemas — sempre aprendendo,
              testando e evoluindo.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Curiosa", "Criativa", "Proativa", "Aprendizado contínuo"].map((tag) => (
                <span
                  key={tag}
                  className="hard-sm bg-paper px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-olive uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {PILARES.map((p, i) => (
              <div
                key={p.title}
                className={`reveal hard hard-lift flex gap-4 p-5 ${p.bg}`}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <p.icon className="mt-0.5 size-6 shrink-0" />
                <div>
                  <h3 className="font-display text-xl">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed opacity-85">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
