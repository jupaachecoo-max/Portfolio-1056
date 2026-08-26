import { useReveal } from "../hooks/use-reveal";
import { Nav } from "../components/sections/nav";
import { Hero } from "../components/sections/hero";
import { Sobre } from "../components/sections/sobre";
import { Diferencial } from "../components/sections/diferencial";
import { Projetos } from "../components/sections/projetos";
import { TechSkills } from "../components/sections/tech-skills";
import { SoftSkills } from "../components/sections/soft-skills";
import { Certificacoes } from "../components/sections/certificacoes";
import { Idiomas } from "../components/sections/idiomas";
import { Contato } from "../components/sections/contato";

function Index() {
  useReveal();

  return (
    <div className="paper-grid min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Sobre />
        <Diferencial />
        <Projetos />
        <TechSkills />
        <SoftSkills />
        <Certificacoes />
        <Idiomas />
        <Contato />
      </main>
    </div>
  );
}

export default Index;
