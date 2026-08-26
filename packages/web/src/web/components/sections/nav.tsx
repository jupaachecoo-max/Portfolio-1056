const LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#skills", label: "Skills" },
  { href: "#certificacoes", label: "Certificações" },
  { href: "#idiomas", label: "Idiomas" },
  { href: "#contato", label: "Contato" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink/80 bg-cream/85 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#topo" className="font-mono text-[11px] tracking-[0.22em] text-olive uppercase">
          Juliana F. Pacheco
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] tracking-[0.16em] text-olive-soft uppercase transition-colors hover:text-orange"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-orange" />
          <span className="size-2.5 rounded-full bg-lilac" />
          <span className="size-2.5 rounded-full bg-lilac" />
          <span className="size-2.5 rounded-full bg-lilac" />
        </div>
      </nav>
    </header>
  );
}
