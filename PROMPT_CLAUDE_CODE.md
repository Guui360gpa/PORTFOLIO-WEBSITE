# Prompt para o Claude Code — construir o portfolio

> Cole o bloco abaixo na primeira mensagem do Claude Code, com a pasta `PORTFOLIO` aberta.

---

Você vai construir o site de portfolio do Guilherme Paiva Alves, nesta pasta. O projeto já está documentado, então **não comece a codar antes de ler tudo**. Siga as fases abaixo, na ordem, e pare nos checkpoints.

## FASE 0 — Leitura obrigatória (nesta ordem)

1. `CLAUDE.md`: proposta, público, stack (Astro 5 + TypeScript strict + Tailwind v4), estrutura de pastas alvo, schema dos projetos, seções do site, convenções, requisitos de qualidade, privacidade e fluxo de trabalho. É o seu manual de engenharia.
2. `PORTFOLIO_DADOS.md`: **única fonte de conteúdo**. Todo texto, link, projeto, certificação e número do site vem daqui. Não invente nada. Se faltar algo, pergunte.
3. `DESIGN.md`: **única fonte de decisão visual**: conceito "console de engenharia back-end", tokens de cor, tipografia, grid, componentes, movimento, responsividade, acessibilidade visual.
4. `referencias/`: inspiração visual (detalhes na Fase 1).
5. `.gitignore` e o histórico do git (`git log`). O repositório já existe (branch `main`, 2 commits), então o item "git init" do roadmap do `CLAUDE.md` já está feito. Marque-o como concluído.

Ao terminar, me devolva um resumo de **no máximo 10 linhas** com o que entendeu e as dúvidas reais. Não repita os documentos.

## FASE 1 — Referências visuais (pasta `referencias/`)

Abra e analise cada item. As imagens você abre com a ferramenta de leitura, e os links você busca com WebFetch ou navegador.

| Item | Como usar |
|---|---|
| `Referencia 01.png` + `slxmanagement.url` (https://slxmanagement.com/) | Hero preto com uma enorme visualização de linhas e partículas em vórtice, onde linhas finas e brancas convergem para um núcleo escuro com malha wireframe, e o título grande à esquerda. Navegação em mono com letras espaçadas. Barra de input estilizada no hero. Card com **cantos em colchete** e label `\| EM BREF`. Grade de serviços com linhas de 1px e setas `→`. Contador de scroll `100%` no canto inferior. |
| `Referencia 02.png` + `christendijoux.url` (https://christendijoux.com/) | Print de página inteira, então olhe de cima para baixo: nome **condensado gigante** ocupando a largura, faixa de 3 palavras (`AUTOMATE · INTEGRATE · DEPLOY`) com a do meio em contorno, blocos alternando esquerda/direita com **ilustrações monocromáticas em linhas e pontos** (globo pontilhado, raios, ondas ridgeline, espiral áurea), skills em caixas com borda, experiência em linhas de tabela, "Impact" numerado 01–06, projetos, "Let's work together" com formulário, e nome gigante no rodapé. |

Regras:
- Extraia o **clima**: densidade, ritmo, tipografia, uso de linhas finas, metadados mono, ilustrações generativas.
- **Não copie** textos, logos, ilustrações ou layout pixel a pixel. Toda arte (hero em canvas, ilustrações das áreas) deve ser original, gerada por você em SVG ou canvas.
- Onde a referência e o `DESIGN.md` divergirem, o `DESIGN.md` vence.
- Se não conseguir abrir algum link, diga e siga com as imagens.

## FASE 2 — Scaffold (arquivo por arquivo, conforme o `CLAUDE.md`)

1. Crie o projeto Astro 5 + TypeScript strict + Tailwind v4 **na raiz desta pasta** (sem criar subpasta). Preserve `CLAUDE.md`, `DESIGN.md`, `PORTFOLIO_DADOS.md`, `referencias/` e `.gitignore`.
2. Dependências mínimas, cada pacote extra com justificativa: `astro-icon` + `@iconify-json/simple-icons` + `@iconify-json/lucide`, `@astrojs/sitemap`, `@fontsource` (Big Shoulders Display, Inter, JetBrains Mono).
3. `src/styles/global.css`: transforme os **tokens do `DESIGN.md` §3 e §4** em variáveis CSS e no `@theme` do Tailwind (cores, fontes, escala `display-xl`, `display-l`, `label` etc.).
4. `src/layouts/BaseLayout.astro`: `<html lang="pt-BR">`, SEO, Open Graph, Twitter Card, JSON-LD `Person`, fontes com `swap`.
5. Crie `public/cv/`, `public/images/projects/`, `public/favicon.svg` (monograma GP) e `robots.txt`.

Rode `npm run build` e `npm run check`. **CHECKPOINT 1:** mostre que o projeto sobe em `npm run dev` e aguarde meu OK.

## FASE 3 — Conteúdo tipado (de `PORTFOLIO_DADOS.md` para o código)

- `src/data/profile.ts` ← seções 1 e 2 (identidade, bio, links, frase de impacto)
- `src/data/skills.ts` ← seção 4 (todas as categorias, incluindo IA)
- `src/data/education.ts` ← seções 5 e 7 (formação + 11 cursos/certificações)
- `src/data/experience.ts` ← seção 6 (ASA)
- `src/content/config.ts` + `src/content/projects/*.md` ← seção 8, um arquivo por projeto, seguindo exatamente o schema do `CLAUDE.md`. Categorias: `backend` (6 destaques), `dados` (3 destaques + Banco de Dados), `estudos`, e as "Outras APIs REST" entram como `backend` com `featured: false`.

Regras:
- Os números do "Impacto" (ex.: repositórios, APIs, certificações) devem ser **contados a partir dos dados**, e não digitados à mão.
- **Telefone/WhatsApp aparece no site** (decisão do Guilherme, já registrada no `CLAUDE.md`): seção Contato e rodapé, com link `wa.me`, sem número em texto puro no HTML estático, conforme a seção Privacidade do `CLAUDE.md`.
- Pendências do `PORTFOLIO_DADOS.md` §10: foto (`public/images/profile.webp`), cartões dos projetos (`public/images/projects/<slug>.webp`) e PDFs dos currículos (`public/cv/`) **já existem**, então use esses arquivos. Certificações são só listadas, **sem links nem botões**. O que ainda estiver pendente no §10, **não bloqueie**: use placeholder e liste no final.

**CHECKPOINT 2:** `npm run check` limpo. Resuma o que foi migrado e o que ficou pendente.

## FASE 4 — Componentes e seções (um componente por seção, `src/components/`)

Siga a ordem do `CLAUDE.md` e os componentes do `DESIGN.md` §6. Cabeçalho de seção padrão `NN / 08 · NOME` + título display + linha.

| # | Componente | Dados | Visual (DESIGN.md §6) |
|---|---|---|---|
| — | `Nav` | profile | fixa, monograma GPA, links indexados, relógio local de Osasco, overlay `MENU` no mobile |
| 1 | `Hero` | profile | label com ponto de acento pulsando, 3 linhas display, **nome em `display-xl`**, faixa `MODELAR · INTEGRAR · ENTREGAR` (meio em contorno), CTAs, **canvas de partículas/linhas convergindo para um núcleo** (inspiração SLX, mas original) |
| 2 | `About` | profile | texto + card **ficha técnica** mono ao lado |
| 3 | `Areas` | profile | duas áreas (Backend Java / Dados & BI), com card de **cantos em colchete** e grade 2 colunas com `→`, e ilustrações SVG próprias alternando esquerda/direita |
| 4 | `Skills` | skills | caixas com borda, cabeçalho mono + contador, tags mono, ícones `simple-icons` monocromáticos |
| 5 | `Projects` + `ProjectCard` | collection | destaques em cards grandes (cinza que ganha cor no hover), **filtro por categoria** com script nativo, lista secundária em linhas de tabela |
| 6 | `Experience` | experience | linha de tabela em 3 colunas |
| 7 | `Education` | education | linhas de tabela / linha do tempo, certificações |
| 8 | `Contact` | profile | `VAMOS CONVERSAR`, e-mail grande, WhatsApp, formulário Formspree/Web3Forms (chave em `.env`, com `.env.example`), GitHub, LinkedIn, **2 botões de CV** |
| — | `Footer` | profile | nome gigante, 4 colunas mono, ilustração sutil, **indicador de scroll `000%→100%`** |

Entre as seções, use o bloco "Impacto" numerado 01–06 do `DESIGN.md` (só com números reais).

Faça em **lotes**: Nav + Hero → About + Areas → Skills + Projects → Experience + Education → Contact + Footer. Ao fim de cada lote, rode o build e verifique no navegador, em **desktop e mobile**.

**CHECKPOINT 3:** depois do Hero, pare e me mostre. É a peça que define a identidade visual, e ajustar cedo é mais barato.

## FASE 5 — Movimento, acessibilidade e SEO

- Movimento do `DESIGN.md` §7: entradas com `IntersectionObserver` e stagger, revelação de títulos por máscara, texto "decodificando" nos labels, canvas pausado fora da tela. **Tudo desligado com `prefers-reduced-motion`.**
- Acessibilidade (`DESIGN.md` §10): foco visível em `--accent`, canvas e ilustrações com `aria-hidden`, nome real em texto normal (o contorno é decorativo), alvos de toque ≥ 44px, contraste AA.
- SEO: `<title>` e description, OG image (`public/og-image.png`, 1200×630, conforme `DESIGN.md` §9), sitemap, robots, JSON-LD.
- Rode Lighthouse (desktop e mobile). Meta: **≥ 95** nas quatro categorias. Corrija até chegar lá e me diga os números.

## FASE 6 — Fechamento

1. `npm run build` e `npm run check` sem erros ou warnings.
2. Atualize o **Roadmap do `CLAUDE.md`** (marque o que foi feito) e a seção de pendências do `PORTFOLIO_DADOS.md`.
3. Commits em Conventional Commits, **um por fase** (`feat:`, `content:`, `docs:`...), na `main`. Não faça push nem deploy sem eu pedir.
4. Entregue um relatório curto: o que foi feito, os números do Lighthouse, as pendências minhas (URL/chave do formulário) e como publicar na Vercel.

## Regras gerais (valem em todas as fases)

- Português (pt-BR) no conteúdo. Código, arquivos e variáveis em inglês.
- Nada de dados pessoais hard-coded nos componentes: tudo vem de `src/data` e das collections.
- Qualquer decisão visual que o `DESIGN.md` não cubra → pergunte antes de inventar.
- Nunca declare algo "pronto" sem ter rodado build, check e visto no navegador.
- Se encontrar contradição entre os documentos, aponte e proponha a solução em vez de escolher em silêncio.
- Raio de borda 0, 1px de linha, hierarquia por opacidade, acento verde `#a2c8b1` só em detalhes.
