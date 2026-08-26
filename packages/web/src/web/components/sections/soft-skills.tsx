import { SectionHeading } from "./section-heading";

type Soft = { title: string; text: string; highlight: boolean };

const SOFT: Soft[] = [
  {
    title: "Pensamento criativo",
    text: "Capacidade de transformar ideias e problemas em soluções.",
    highlight: true,
  },
  {
    title: "Empatia",
    text: "Compreensão das necessidades e perspectivas dos usuários.",
    highlight: true,
  },
  {
    title: "Comunicação",
    text: "Facilidade para apresentar ideias e colaborar com diferentes pessoas.",
    highlight: true,
  },
  {
    title: "Proatividade",
    text: "Iniciativa para buscar soluções, aprender e contribuir.",
    highlight: true,
  },
  {
    title: "Resolução de problemas",
    text: "Capacidade de analisar desafios e encontrar soluções práticas.",
    highlight: true,
  },
  {
    title: "Adaptabilidade",
    text: "Facilidade para aprender novas ferramentas e tecnologias.",
    highlight: true,
  },
  {
    title: "Aprendizado contínuo",
    text: "Interesse constante em aprender e evoluir profissionalmente.",
    highlight: true,
  },
  {
    title: "Trabalho em equipe",
    text: "Colaboração e troca de conhecimentos para construir soluções.",
    highlight: false,
  },
  {
    title: "Organização",
    text: "Capacidade de estruturar tarefas, prioridades e processos.",
    highlight: false,
  },
  {
    title: "Pensamento crítico",
    text: "Capacidade de analisar diferentes perspectivas antes de tomar decisões.",
    highlight: false,
  },
];

export function SoftSkills() {
  return (
    <section className="border-t-2 border-ink/80 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          label="Soft Skills"
          title="Como eu trabalho com as pessoas."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOFT.map((s, i) => (
            <div
              key={s.title}
              className={`reveal hard-lift p-5 ${
                s.highlight
                  ? i % 3 === 1
                    ? "hard bg-lilac"
                    : "hard bg-orange text-cream"
                  : "border-2 border-dashed border-ink/45 bg-cream"
              }`}
              style={{ transitionDelay: `${i * 55}ms` }}
            >
              <h3 className="font-display text-xl leading-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-85">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
