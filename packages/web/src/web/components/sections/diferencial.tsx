import { SectionHeading } from "./section-heading";

const FLUXO = [
  { label: "Usuário", bg: "bg-paper" },
  { label: "Design", bg: "bg-lilac" },
  { label: "Tecnologia", bg: "bg-paper" },
  { label: "IA", bg: "bg-orange text-cream" },
  { label: "Solução", bg: "bg-olive text-cream" },
];

export function Diferencial() {
  return (
    <section className="border-t-2 border-ink/80 bg-paper/40 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          label="Meu diferencial"
          title="Design + Tecnologia + Inteligência Artificial"
          subtitle="Mais do que criar interfaces visualmente bonitas, busco entender problemas, necessidades e comportamentos para desenvolver soluções que façam sentido para quem realmente vai utilizá-las."
        />

        <div className="reveal mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {FLUXO.map((step, i) => (
            <div key={step.label} className="flex items-center gap-3 sm:gap-4">
              <div
                className={`hard hard-lift px-5 py-3 font-display text-lg sm:text-xl ${step.bg}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {step.label}
              </div>
              {i < FLUXO.length - 1 ? (
                <svg viewBox="0 0 44 16" className="h-4 w-8 shrink-0 sm:w-11" aria-hidden="true">
                  <path
                    d="M1 8h36M30 2l7 6-7 6"
                    stroke="#F04A23"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              ) : null}
            </div>
          ))}
        </div>

        <p className="reveal mx-auto mt-10 max-w-xl text-center font-mono text-[11px] tracking-[0.18em] text-olive-soft uppercase">
          processo antes do pixel · decisão antes do detalhe
        </p>
      </div>
    </section>
  );
}
