import { Terminal, GitBranch, PenTool, Brain, FileSpreadsheet } from "lucide-react";
import { SectionHeading } from "./section-heading";

const CATEGORIAS = [
  {
    icon: Terminal,
    title: "Desenvolvimento",
    items: ["JavaScript", "HTML", "CSS", "C", "C++", "SQL"],
    bg: "bg-paper",
  },
  {
    icon: GitBranch,
    title: "Versionamento",
    items: ["Git", "GitHub"],
    bg: "bg-lilac",
  },
  {
    icon: PenTool,
    title: "Design e Prototipação",
    items: ["Figma", "Canva"],
    bg: "bg-paper",
  },
  {
    icon: Brain,
    title: "Inteligência Artificial",
    items: ["IA aplicada ao Design", "IA aplicada ao Desenvolvimento"],
    bg: "bg-orange text-cream",
  },
  {
    icon: FileSpreadsheet,
    title: "Ferramentas de Produtividade",
    items: ["Microsoft Word", "Excel", "PowerPoint"],
    bg: "bg-paper",
  },
];

export function TechSkills() {
  return (
    <section id="skills" className="border-t-2 border-ink/80 bg-paper/40 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" label="Tech Skills" title="Ferramentas do dia a dia." />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIAS.map((cat, i) => (
            <div
              key={cat.title}
              className={`reveal hard hard-lift p-5 ${cat.bg} ${i === 4 ? "lg:col-span-1" : ""}`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="flex items-center gap-3">
                <cat.icon className="size-5" />
                <h3 className="font-display text-xl">{cat.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-olive uppercase"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
