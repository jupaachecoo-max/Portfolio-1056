import { useEffect, useState } from "react";
import { Expand, X } from "lucide-react";
import { SectionHeading } from "./section-heading";

const TOPICOS = [
  "Conversação prática",
  "Desenvolvimento de pronúncia",
  "Vocabulário para ambiente profissional",
  "Preparação para entrevistas",
];

export function Idiomas() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="idiomas" className="border-t-2 border-ink/80 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="07" label="Idiomas" title="Comunicação além do português." />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="reveal hard self-start bg-paper p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-3xl text-olive">Inglês</h3>
              <span className="hard-sm bg-orange px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-cream uppercase">
                Intermediário
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-olive-soft">
              Certificado de <strong className="text-olive">40 horas</strong> de Professional
              English Communication & Interview Training, emitido pela English Academy em
              21/07/2026.
            </p>

            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {TOPICOS.map((t) => (
                <li
                  key={t}
                  className="border-2 border-ink bg-cream px-3 py-2 font-mono text-[10px] leading-snug tracking-[0.12em] text-olive uppercase"
                >
                  {t}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="hard hard-lift mt-6 inline-flex cursor-pointer items-center gap-2 bg-olive px-5 py-2.5 font-medium text-cream"
            >
              <Expand className="size-4" />
              Ver certificado
            </button>
          </div>

          <div className="grid gap-6">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="reveal hard hard-lift group cursor-pointer bg-paper p-3 text-left"
            >
              <img
                src="/images/certificado-ingles.png"
                alt="Certificado de conclusão — Professional English Communication & Interview Training, English Academy"
                className="w-full border-2 border-ink/20"
              />
              <span className="mt-2 flex items-center justify-between px-1 pb-1 font-mono text-[10px] tracking-[0.16em] text-olive-soft uppercase">
                English Academy · 21/07/2026
                <Expand className="size-3.5 transition-transform group-hover:scale-125" />
              </span>
            </button>

            <div className="reveal hard bg-lilac p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-3xl text-olive">Espanhol</h3>
                <span className="hard-sm bg-cream px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-olive uppercase">
                  Intermediário
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-olive/80">
                Leitura, compreensão e conversação em contextos do dia a dia e profissionais.
              </p>
            </div>
          </div>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm">
          <button
            type="button"
            aria-label="Fechar certificado"
            onClick={() => setOpen(false)}
            className="absolute inset-0 size-full cursor-zoom-out"
          />
          <div className="relative max-h-full w-full max-w-4xl overflow-auto">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="hard absolute top-3 right-3 cursor-pointer bg-cream p-2 text-olive"
            >
              <X className="size-4" />
            </button>
            <img
              src="/images/certificado-ingles.png"
              alt="Certificado de conclusão — Professional English Communication & Interview Training, English Academy"
              className="w-full border-2 border-cream bg-white"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
