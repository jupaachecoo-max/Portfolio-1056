import { Mail, Linkedin, ArrowUpRight } from "lucide-react";

export function Contato() {
  return (
    <section id="contato" className="border-t-2 border-ink/80 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="reveal hard relative overflow-hidden bg-olive px-6 py-14 text-cream sm:px-12 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, #F4EFDA 1px, transparent 1px), linear-gradient(to bottom, #F4EFDA 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative">
            <span className="font-mono text-[11px] tracking-[0.22em] text-lilac uppercase">
              [ 08 — Contato ]
            </span>
            <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl">
              Vamos criar algo juntos?
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-cream/80">
              Estou aberta a novas oportunidades, projetos e conexões nas áreas de UX/UI, Front-End
              e Inteligência Artificial.
            </p>

            <div className="mt-9 grid gap-4 sm:max-w-2xl sm:grid-cols-2">
              <a
                href="mailto:jupaachecoo@gmail.com"
                className="hard hard-lift group flex items-center gap-4 bg-cream p-5 text-olive"
              >
                <span className="hard-sm flex size-11 shrink-0 items-center justify-center bg-orange text-cream">
                  <Mail className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-[0.18em] text-olive-soft uppercase">
                    E-mail
                  </span>
                  <span className="block truncate font-display text-lg">
                    jupaachecoo@gmail.com
                  </span>
                </span>
                <ArrowUpRight className="ml-auto size-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>

              <a
                href="https://www.linkedin.com/in/juliana-ferreira-pacheco-74a099384"
                target="_blank"
                rel="noreferrer noopener"
                className="hard hard-lift group flex items-center gap-4 bg-lilac p-5 text-olive"
              >
                <span className="hard-sm flex size-11 shrink-0 items-center justify-center bg-cream text-olive">
                  <Linkedin className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-[0.18em] text-olive-soft uppercase">
                    LinkedIn
                  </span>
                  <span className="block truncate font-display text-lg">
                    Juliana Ferreira Pacheco
                  </span>
                </span>
                <ArrowUpRight className="ml-auto size-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t-2 border-ink/25 pt-6 sm:flex-row">
          <p className="font-mono text-[11px] tracking-[0.16em] text-olive-soft uppercase">
            © 2026 Juliana Ferreira Pacheco
          </p>
          <p className="font-mono text-[11px] tracking-[0.16em] text-olive-soft uppercase">
            UX/UI · Front-End · IA
          </p>
        </footer>
      </div>
    </section>
  );
}
