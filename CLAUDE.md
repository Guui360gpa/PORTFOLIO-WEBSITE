# CLAUDE.md — Portfolio Guilherme Paiva Alves

Guia do projeto para o Claude Code. Leia antes de qualquer alteração.

## Proposta

Website de portfolio profissional de **Guilherme Paiva Alves**, estudante de Desenvolvimento de Software Multiplataforma (FATEC Osasco) que busca a primeira vaga de estágio/júnior em duas áreas:

1. **Backend Java**: Java, Spring Boot, APIs REST, PostgreSQL
2. **Dados & BI**: SQL, Python, Excel, Power BI

> As duas áreas têm o **mesmo peso** no site: não rotular nenhuma como "principal" ou "secundária" (decisão do Guilherme, para não afastar recrutadores de dados).

**Objetivo do site:** em menos de 30 segundos, um recrutador ou tech lead precisa entender quem é o Guilherme, o que ele sabe fazer e onde ver o código. Também precisa conseguir baixar o currículo da área certa e entrar em contato.

**Público-alvo:** recrutadores de tecnologia (leitura rápida, muitas vezes no celular) e desenvolvedores técnicos (vão abrir o GitHub).

## Arquivos de referência

| Arquivo | Conteúdo | Regra |
|---|---|---|
| `PORTFOLIO_DADOS.md` | **Fonte da verdade do conteúdo**: bio, competências, formação, experiência, certificações, projetos, contato | Todo texto do site vem daqui. Não invente dados, números ou projetos. Se faltar algo, pergunte. |
| `DESIGN.md` | Identidade visual, cores, tipografia, layout, animações | Toda decisão visual vem daqui. **Este arquivo (CLAUDE.md) não trata de design.** |
| `referencias/` | Sites e imagens de inspiração visual | Consulte junto com o `DESIGN.md`. |

## Stack recomendada

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | **Astro 5** | Gera HTML estático (rápido e bom para SEO), envia zero JS por padrão e tem componentes simples |
| Linguagem | **TypeScript** (strict) | Tipagem do conteúdo (projetos, skills) e menos erros |
| Estilo | **Tailwind CSS v4** | Utilitários. Tokens e valores visuais definidos conforme o `DESIGN.md` |
| Interatividade | Scripts nativos do Astro (`<script>`) | Filtro de projetos, menu mobile e tema. Evite React/Vue salvo necessidade real |
| Conteúdo | **Astro Content Collections** (JSON/MD em `src/content/`) | Dados separados da marcação. Adicionar um projeto = criar um arquivo |
| Ícones | `astro-icon` + Iconify (`simple-icons`, `lucide`) | Logos de tecnologias sem baixar SVG manualmente |
| Formulário de contato | Formspree ou Web3Forms | Sem back-end próprio |
| Deploy | **Vercel** (alternativa: GitHub Pages ou Netlify) | Deploy automático a cada push na `main`, HTTPS e preview por branch |
| Gerenciador de pacotes | npm | Padrão, sem configuração extra |
| Node | 20 LTS ou superior | |

> Por que não Spring Boot no portfolio? Um site estático é mais rápido, gratuito para hospedar e não cai. As habilidades de back-end ficam comprovadas pelos projetos linkados, não pelo site em si.

## Estrutura de pastas (alvo)

```
PORTFOLIO/
├── CLAUDE.md
├── DESIGN.md
├── PORTFOLIO_DADOS.md
├── referencias/
├── public/
│   ├── cv/                     # PDFs dos currículos (Backend Java e Dados)
│   ├── images/projects/        # prints dos projetos (webp)
│   ├── favicon.svg
│   └── og-image.png            # imagem de compartilhamento (1200x630)
├── src/
│   ├── content/
│   │   ├── projects/           # um .md por projeto (frontmatter tipado)
│   │   └── config.ts           # schemas zod das collections
│   ├── data/
│   │   ├── profile.ts          # nome, contato, links, bio
│   │   ├── skills.ts           # competências por categoria
│   │   ├── education.ts        # formação + certificações
│   │   └── experience.ts
│   ├── components/             # Hero, About, Skills, ProjectCard, Timeline, Contact...
│   ├── layouts/BaseLayout.astro  # <head>, SEO, fontes
│   ├── pages/
│   │   ├── index.astro         # one-page com todas as seções
│   │   └── 404.astro
│   └── styles/global.css
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

### Schema de projeto (`src/content/config.ts`)
```ts
title: string
description: string          // 1–2 frases
highlights: string[]         // regras de negócio / diferenciais
tech: string[]
category: 'backend' | 'dados' | 'estudos'
featured: boolean
repo: string (url)
demo?: string (url)
image?: string
video?: { src, poster, caption }  // loop no lugar da imagem
order: number
```

## Seções do site (one-page)

1. **Hero**: nome, título, tagline e CTAs (Projetos · Currículo · Contato)
2. **Sobre**
3. **Áreas de atuação**: Backend Java / Dados & BI
4. **Competências** por categoria, incluindo IA
5. **Projetos**: destaques em cards, filtro por categoria (Backend · Dados/SQL · Estudos) e lista secundária
6. **Experiência**: ASA
7. **Formação & Certificações**
8. **Contato**: e-mail, WhatsApp/telefone, LinkedIn, GitHub e formulário, além do download dos dois currículos

## Comandos

```bash
npm install        # instalar dependências
npm run dev        # servidor local em http://localhost:4321
npm run build      # build de produção em dist/
npm run preview    # servir o build localmente
npm run check      # astro check (tipos)
```

## Convenções

- **Idioma do conteúdo:** português (pt-BR). Código, nomes de arquivos, variáveis e commits de código em inglês.
- **Componentes:** PascalCase (`ProjectCard.astro`). Um componente por seção.
- **Sem texto hard-coded** de dados pessoais nos componentes: sempre importar de `src/data/` ou das collections.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `content:`, `chore:`, `docs:`).
- **Branches:** `main` (produção) + branches `feat/<nome>` quando a mudança for grande.
- **Imagens:** `.webp`, com `alt` descritivo, usando `<Image />` do Astro para otimizar.
- **Links externos:** `target="_blank" rel="noopener noreferrer"`.

## Requisitos de qualidade

- **Responsivo** (mobile first): recrutadores abrem no celular.
- **Lighthouse ≥ 95** em Performance, Acessibilidade, Boas práticas e SEO.
- **Acessibilidade:** HTML semântico, navegação por teclado, foco visível, `prefers-reduced-motion` respeitado (exceção: o canvas do hero anima para todos, com botão de pausar; ver `DESIGN.md`) e contraste AA.
- **SEO:** `<title>` e `meta description` próprios, Open Graph e Twitter Card (`og-image.png`), `sitemap` (`@astrojs/sitemap`), `robots.txt`, `lang="pt-BR"` e JSON-LD `Person`.
- **Performance:** fontes com `font-display: swap`, imagens lazy e JS mínimo.
- **Sem dependências desnecessárias**: justifique qualquer pacote novo.

## Privacidade

- O telefone/WhatsApp **pode** aparecer publicamente (decisão do Guilherme). Mostrar na seção Contato e no rodapé, com link `https://wa.me/5511912731727`. Para reduzir spam de bots, não deixar o número em texto puro no HTML estático: montar o link/texto no cliente com um script mínimo ou ofuscar de forma simples, mantendo acessível (`aria-label`) e com fallback sem JS para o formulário e o e-mail.
- Nunca commitar chaves de API ou tokens (ex.: chave do Formspree vai em `.env`, e `.env` fica no `.gitignore`).

## Fluxo de trabalho para o Claude

1. Conteúdo novo ou alterado → atualizar primeiro o `PORTFOLIO_DADOS.md`, depois `src/data`/`src/content`.
2. Qualquer decisão visual → consultar o `DESIGN.md`. Se não estiver definido lá, perguntar.
3. Depois de mudanças, rodar `npm run build` e `npm run check` antes de dizer que terminou.
4. Verificar o resultado no navegador (desktop e mobile) quando a mudança for visual.

## Roadmap

- [x] `git init` próprio na pasta PORTFOLIO (hoje ela está dentro do repositório do diretório do usuário) e criar o repo `portfolio` no GitHub
- [x] Scaffold Astro + TypeScript + Tailwind
- [x] Migrar conteúdo do `PORTFOLIO_DADOS.md` para `src/data` e `src/content`
- [x] Implementar as seções
- [x] SEO, sitemap e OG image (Lighthouse: mobile 97/100/100/100, desktop 100/100/100/100)
- [ ] Deploy na Vercel com domínio (ex.: `guilhermepaiva.dev`, opcional)
- [ ] Futuro: versão em inglês (i18n do Astro), modo claro/escuro, analytics leve (Vercel Analytics ou Umami)
