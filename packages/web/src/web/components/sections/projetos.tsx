import { ArrowUpRight, Plus } from "lucide-react";
import { SiBehance, SiGithub } from "react-icons/si";
import { SectionHeading } from "./section-heading";

const PROJETOS = [
  {
    href: "https://www.behance.net/julianaferreir38",
    icon: SiBehance,
    tag: "UX/UI · Prototipação",
    title: "Behance",
    text: "Estudos de caso de UX/UI: pesquisa, arquitetura de informação, wireframes e protótipos navegáveis no Figma — com o raciocínio por trás de cada decisão de interface.",
    chips: ["Figma", "Protótipos", "Design System"],
    bg: "bg-lilac",
  },
  {
    href: "https://github.com/jupaachecoo-max",
    icon: SiGithub,
    tag: "Front-End · IA",
    title: "GitHub",
    text: "Código dos projetos: interfaces responsivas em HTML, CSS e JavaScript, experimentos com IA aplicada ao desenvolvimento e prática de versionamento com Git.",
    chips: ["JavaScript", "HTML/CSS", "Git"],
    bg: "bg-paper",
  },
];

export function Projetos() {
  return (
    <section id="projetos" className="border-t-2 border-ink/80 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          label="Projetos"
          title="Onde o processo aparece."
          subtitle="Cada projeto começa com uma pergunta: quem vai usar isso e qual problema precisa ser resolvido? O resultado visual é a última etapa — não a primeira."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROJETOS.map((p, i) => (
            <a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noreferrer noopener"
              className={`reveal hard hard-lift group flex flex-col p-6 ${p.bg}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <p.icon className="size-8 text-olive" />
                <ArrowUpRight className="size-6 text-olive transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <span className="mt-5 font-mono text-[11px] tracking-[0.18em] text-orange uppercase">
                {p.tag}
              </span>
              <h3 className="mt-2 font-display text-3xl text-olive">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-olive-soft">{p.text}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.chips.map((c) => (
                  <span
                    key={c}
                    className="border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-olive uppercase"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </a>
          ))}

          <div className="reveal flex flex-col items-start justify-center border-2 border-dashed border-ink/45 p-6 md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="hard-sm flex size-9 items-center justify-center bg-cream">
                <Plus className="size-4 text-orange" />
              </span>
              <h3 className="font-display text-2xl text-olive">Espaço para novos projetos</h3>
            </div>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-olive-soft">
              Esta seção foi construída para crescer: novos estudos de caso de UX/UI, interfaces
              front-end e experimentos com IA entram aqui conforme forem finalizados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
