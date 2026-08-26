# Juliana Ferreira Pacheco — Portfólio (Web)

Portfólio pessoal de uma UX/UI Designer & Front-End Developer aplicada a IA. Site único (one-page)
em português, estilo "caderno retrô": papel milimetrado creme, tipografia serifada grande, fotos em
polaroid inclinadas, adesivos e badges. Objetivo: mostrar quem ela é, projetos, skills, certificações
e converter em contato.

## Brand & Colors

Tokens em `packages/web/src/web/styles.css` (`:root`), consumidos via Tailwind (`bg-cream`, `text-olive`...).

| Token | Hex | Uso |
|-------|-----|-----|
| cream | #F4EFDA | Fundo principal (papel) |
| grid | #E0B8A6 | Linhas do papel milimetrado (baixa opacidade) |
| olive | #2C3A26 | Texto principal, títulos, botão primário |
| olive-soft | #4F6244 | Texto secundário |
| orange | #F04A23 | Destaque, sublinhados, adesivos, CTA |
| lilac | #C6BAF0 | Adesivos, chips secundários, detalhes |
| paper | #FBF8EE | Cards e superfícies (polaroid, cards) |
| ink | #1B2418 | Bordas duras (estilo sticker/outline 2px) |

Estética: sem sombras suaves difusas — usar **borda 2px ink + sombra dura offset** (`4px 4px 0 ink`).

## Typography

- **Display:** Fraunces (serifada, `opsz` alto) — títulos de seção e hero, pesos 400/600, tracking apertado.
- **Body:** DM Sans — parágrafos, chips, botões.
- **Mono/label:** DM Mono para etiquetas curtas em caixa alta (ex.: `[ 01 — SOBRE MIM ]`).
- Fontes via Google Fonts no `index.html`.

## Layout & Sections (one-page, `packages/web/src/web/pages/index.tsx`)

Componentes de seção em `packages/web/src/web/components/sections/`:

1. **Nav** — barra fixa fina, nome à esquerda, âncoras à direita, pontinhos coloridos.
2. **Hero** — nome + título, texto curto, 2 botões (Ver meus projetos / Entre em contato), foto em
   polaroid inclinada com adesivo "OI!" e flor sorridente. Reveal escalonado no load.
3. **Sobre mim** — texto + 3 chips destacados (UX/UI · Front-End · IA).
4. **Meu diferencial** — fluxo Usuário → Design → Tecnologia → IA → Solução em cápsulas conectadas.
5. **Projetos** — cards para Behance e GitHub (links externos) + card "espaço para novos projetos".
6. **Tech Skills** — 5 categorias em cards com badges. Sem barras de porcentagem.
7. **Soft Skills** — grid; 7 destaques com fundo laranja/lilás, demais em outline.
8. **Certificações** — cards só com nome do curso + instituição (sem imagem, sem botão).
9. **Idiomas** — Inglês (intermediário) com a imagem original do certificado + botão "Ver certificado"
   que abre um lightbox; Espanhol (intermediário). Sem percentuais.
10. **Contato** — bloco de destaque escuro-oliva, e-mail `mailto:` e LinkedIn (nova aba) com ícones.
11. **Footer** — assinatura curta.

## Motion

Um único load orquestrado: reveal escalonado no hero (CSS keyframes) + `IntersectionObserver`
(`useReveal`) que adiciona `.is-visible` nas seções ao entrarem na viewport. Hover: translate -2px
com sombra dura maior. Nada exagerado.

## Assets

- `/images/juliana.png` — foto do hero (polaroid).
- `/images/certificado-ingles.png` — certificado de inglês, usado sem alteração.

## Key Flow

Abrir → ler hero → rolar por sobre/projetos/skills → clicar em Behance/GitHub ou no e-mail/LinkedIn.
