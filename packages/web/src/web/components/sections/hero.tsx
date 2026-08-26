import { ArrowRight, Mail } from "lucide-react";

function Flower({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g className="anim-spin-slow" style={{ transformOrigin: "50px 50px" }}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="50"
            cy="24"
            rx="17"
            ry="21"
            fill="#FBF8EE"
            stroke="#1B2418"
            strokeWidth="3"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="18" fill="#C6BAF0" stroke="#1B2418" strokeWidth="3" />
      <circle cx="44" cy="46" r="2.6" fill="#1B2418" />
      <circle cx="56" cy="46" r="2.6" fill="#1B2418" />
      <path
        d="M43 55c2.6 3.4 11.4 3.4 14 0"
        stroke="#1B2418"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden px-5 pt-14 pb-20 sm:px-8 sm:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span
            className="anim-rise inline-flex items-center gap-2 border-2 border-ink bg-lilac px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-ink uppercase"
            style={{ animationDelay: "60ms" }}
          >
            Portfólio · 2026
          </span>

          <h1
            className="anim-rise mt-6 font-display text-[13vw] leading-[0.86] tracking-tight text-olive sm:text-7xl lg:text-[5.4rem]"
            style={{ animationDelay: "160ms" }}
          >
            Juliana
            <br />
            Ferreira
            <br />
            <span className="underline-sketch">Pacheco</span>
          </h1>

          <p
            className="anim-rise mt-6 max-w-lg font-display text-xl leading-snug text-olive-soft sm:text-2xl"
            style={{ animationDelay: "280ms" }}
          >
            UX/UI Designer & Front-End Developer aplicada à{" "}
            <span className="text-orange">Inteligência Artificial</span>
          </p>

          <p
            className="anim-rise mt-5 max-w-xl text-[15px] leading-relaxed text-olive-soft"
            style={{ animationDelay: "380ms" }}
          >
            Gosto de unir design e tecnologia para transformar ideias em experiências digitais
            simples, intuitivas e funcionais. Venho desenvolvendo minhas habilidades em UX/UI,
            Front-End e Inteligência Artificial, buscando sempre aprender, experimentar e criar
            soluções centradas nas pessoas.
          </p>

          <div
            className="anim-rise mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "480ms" }}
          >
            <a
              href="#projetos"
              className="hard hard-lift inline-flex items-center gap-2 bg-olive px-6 py-3 font-medium text-cream"
            >
              Ver meus projetos
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#contato"
              className="hard hard-lift inline-flex items-center gap-2 bg-paper px-6 py-3 font-medium text-olive"
            >
              <Mail className="size-4" />
              Entre em contato
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <Flower className="anim-pop absolute -top-6 -left-4 z-20 size-20 sm:-left-8 sm:size-24" />

          <div
            className="anim-pop relative z-10"
            style={{ ["--tilt" as string]: "3deg", animationDelay: "240ms" }}
          >
            <div
              className="anim-float relative bg-paper p-3 pb-14 shadow-[8px_8px_0_#1B2418]"
              style={{ ["--tilt" as string]: "3deg", border: "2px solid #1B2418" }}
            >
              <img
                src="/images/juliana.png"
                alt="Juliana Ferreira Pacheco"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <span className="absolute bottom-4 left-4 font-mono text-[11px] tracking-[0.18em] text-olive-soft uppercase">
                Juliana · UX/UI + Front-End
              </span>
            </div>
          </div>

          <div
            className="anim-pop absolute -bottom-5 -left-2 z-20 border-2 border-ink bg-orange px-4 py-2 font-display text-lg text-cream sm:-left-6"
            style={{ ["--tilt" as string]: "-6deg", animationDelay: "560ms" }}
          >
            oi, tudo bem?
          </div>

          <div
            className="anim-pop absolute -top-3 right-0 z-20 border-2 border-ink bg-lilac px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-ink uppercase"
            style={{ ["--tilt" as string]: "8deg", animationDelay: "680ms" }}
          >
            design + código + IA
          </div>
        </div>
      </div>
    </section>
  );
}
