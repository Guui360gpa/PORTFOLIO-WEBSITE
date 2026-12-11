# DESIGN.md — Portfolio Guilherme Paiva Alves

Fonte da verdade para **toda decisão visual**. Conteúdo fica no `PORTFOLIO_DADOS.md` e stack/projeto no `CLAUDE.md`.

## 1. Referências

| Referência | O que aproveitar |
|---|---|
| `referencias/Referencia 01.png` + slxmanagement.com | Hero escuro com uma grande visualização em partículas/linhas e o título à esquerda. Card de conteúdo com **cantos em colchete**. Grid de serviços com bordas finas e setas `→`. Labels mono em caixa alta e espaçadas. Contador de scroll `100%` no rodapé. |
| `referencias/Referencia 02.png` + christendijoux.com | Tipografia display **condensada gigante** (nome ocupando a largura toda). Estética "terminal/engenharia": metadados mono (`01 / 02`, coordenadas, horário local). Ilustrações monocromáticas em linhas e pontos (globo pontilhado, raios, ondas, espiral). Skills em caixas com bordas. Experiência em linhas de tabela. Numeração 01–06 em "Impacto". Nome gigante no rodapé. |

**Regra:** são inspirações. Não copie textos, logos, ilustrações nem layouts pixel a pixel. Recrie o *clima* com conteúdo e arte próprios.

## 2. Conceito

**"Console de engenharia back-end."** Interface monocromática, escura e técnica, como um painel de observabilidade/terminal. Ela comunica o perfil do Guilherme: APIs, dados, infraestrutura. A sensação é de precisão, com linhas de 1px, grid visível, metadados em mono e tipografia display condensada como elemento gráfico.

Palavras-chave: **monocromático · técnico · editorial · preciso · silencioso.**

## 3. Cores

Paleta quase só preto e branco "papel". Hierarquia por **opacidade**, não por cor. Um único acento, usado com parcimônia.

```css
:root {
  /* base */
  --ink:        #050505;  /* fundo principal */
  --stage:      #0b0b0b;  /* fundo de seções/cards alternados */
  --surface:    #151515;  /* inputs, hover de células */
  --paper:      #f2f2ee;  /* texto principal (off-white quente) */

  /* texto por opacidade do papel */
  --text-1: #f2f2ee;            /* títulos */
  --text-2: rgb(242 242 238 / .70); /* parágrafos */
  --text-3: rgb(242 242 238 / .55); /* labels, metadados (era .45 = 4.1:1, abaixo do AA; .55 ≈ 5.7:1) */
  --text-4: rgb(242 242 238 / .25); /* desabilitado, decoração */

  /* linhas */
  --line:        rgb(242 242 238 / .12);
  --line-strong: rgb(242 242 238 / .28);

  /* acento único (verde "CRT", ligado a status/online/terminal) */
  --accent:      #a2c8b1;
  --accent-dim:  rgb(162 200 177 / .15);
}
```

Uso do acento: indicador "disponível para estágio" (ponto pulsando), foco de teclado, hover de links de ação e tags `ATIVO/EM ANDAMENTO`. **Nunca** em grandes áreas.

Contraste: `--text-2` sobre `--ink` passa AA. `--text-3` (.55) passa AA em labels/metadados. `--text-4` nunca em texto (nem decorativo): só linhas, pontos e elementos não textuais. Texto em contorno usa traço a 50% de opacidade para manter 3:1 em tamanho grande.

Modo claro: inverte `--ink` ↔ `--paper` (fase futura; não é prioridade).

## 4. Tipografia

| Papel | Fonte | Uso |
|---|---|---|
| Display | **Big Shoulders Display** (700–800) | Nome no hero, títulos de seção em CAIXA ALTA, nome gigante no rodapé, números grandes |
| Texto | **Inter** (400/500) | Parágrafos, títulos de cards, descrições |
| Mono | **JetBrains Mono** (400/500) | Navegação, labels, metadados, tags de tecnologia, botões, código |

Todas pelo Google Fonts (ou `@fontsource`), com `font-display: swap`.

### Escala (fluida com `clamp`)
| Token | Tamanho | Fonte | Detalhes |
|---|---|---|---|
| `display-xl` | `clamp(4rem, 16vw, 14rem)` | Display | `line-height: .85`, uppercase, `letter-spacing: -.01em`. Nome no hero e no rodapé |
| `display-l` | `clamp(2.5rem, 6vw, 5rem)` | Display | `line-height: .95`, uppercase. Títulos de seção |
| `h3` | `clamp(1.5rem, 2.5vw, 2.25rem)` | Inter 400 | `letter-spacing: -.02em`. Frases de destaque (estilo SLX) |
| `h4` | `1.125rem` | Inter 500 | Títulos de cards e projetos |
| `body` | `1rem` / `1.0625rem` | Inter 400 | `line-height: 1.65`, `max-width: 65ch`, cor `--text-2` |
| `small` | `.875rem` | Inter | Descrições secundárias |
| `label` | `.6875rem`–`.75rem` | Mono 500 | uppercase, `letter-spacing: .25em`, cor `--text-3` |
| `tag` | `.6875rem` | Mono | uppercase, `letter-spacing: .08em` |

## 5. Grid, espaçamento e layout

- **Container:** `max-width: 1280px`, padding lateral `clamp(1rem, 4vw, 2.5rem)`.
- **Grid:** 12 colunas no desktop, 4 no mobile, gap `1.5rem`.
- **Espaçamento base:** múltiplos de 4px. Seções com `padding-block: clamp(5rem, 12vw, 10rem)`.
- **Bordas:** sempre 1px, `--line`. Destaque/hover com `--line-strong`.
- **Raio:** `0`. Tudo reto. A única exceção são pontos de status (círculos).
- **Moldura da página:** borda fina de 4–8px de respiro ao redor do viewport (como em christendijoux), opcional no mobile.

### Cabeçalho de seção (padrão para todas)
```
01 / 08  ·  SOBRE                          ← label mono, --text-3
FROM CODE TO DATA                          ← display-l
───────────────────────────────────────    ← linha --line
```
Índice numérico `NN / 08` + nome da seção em mono à esquerda. Metadado opcional à direita (ex.: `STACK · 24`, `2026 — HOJE`).

## 6. Componentes

### Navegação (topo, fixa)
- Esquerda: monograma `GPA` + nome em mono pequeno (`GUILHERME PAIVA` / `BACKEND · DADOS`).
- Direita: links mono uppercase espaçados (`SOBRE  PROJETOS  EXPERIÊNCIA  CONTATO`), prefixados por índice (`01  SOBRE`).
- Extrema direita: relógio local `OSASCO, SP · 14:32` em mono `--text-3`.
- Fundo transparente que vira `--ink` com 80% de opacidade + `backdrop-blur(12px)` + borda inferior `--line` ao rolar.
- Mobile: botão `MENU` em mono, abrindo um overlay em tela cheia com os links em `display-l`.

### Hero
- Label superior: `● DISPONÍVEL PARA ESTÁGIO · OSASCO, SP` (ponto em `--accent` pulsando).
- Bloco de 3 linhas em display médio à esquerda: `CONSTRUINDO / APIS QUE / SUSTENTAM DADOS`.
- **Nome em `display-xl`** ocupando a largura: `GUILHERME PAIVA`.
- Faixa com três palavras em display grande separadas: `MODELAR · INTEGRAR · ENTREGAR`. A do meio fica em contorno (`-webkit-text-stroke: 1px var(--line-strong); color: transparent`).
- Faixa de habilidades logo abaixo do nome: marquee mono infinito da direita para a esquerda (`JAVA ✦ SPRING BOOT ✦ REST APIS ✦ POSTGRESQL ✦ SQL ✦ PYTHON ✦ EXCEL ✦ POWER BI`), com `✦` em `--accent`, fade nas bordas laterais e pausa no hover e pelo botão de pausar do hero. Com `prefers-reduced-motion`, fica parada e quebra em linhas.
- Visual à direita/fundo: **campo de partículas/linhas monocromáticas** em `<canvas>` (inspiração SLX), algo que lembre fluxo de dados/requisições convergindo para um núcleo. Leve e pausado fora da viewport. Anima para todos, inclusive com `prefers-reduced-motion` (decisão do Guilherme), e tem um botão mono `❚❚ PAUSAR ANIMAÇÃO` / `▶ RETOMAR ANIMAÇÃO` à direita do label superior (no mobile, abaixo dele). A escolha fica salva no navegador; pausado desde o início, mostra um quadro estático em forma de disco.
- CTAs: botões mono `VER PROJETOS →` (primário) e `BAIXAR CV ↓` (secundário).

### Card "ficha técnica" (estilo terminal, ao lado do Sobre)
Tabela mono com pares chave/valor e borda `--line`:
```
PERFIL      ─────────────────────
NOME        GUILHERME PAIVA ALVES
FOCO        BACKEND JAVA · DADOS
BASE        OSASCO, SP — BR
FORMAÇÃO    FATEC · DSM (2º SEM)
STATUS      ● DISPONÍVEL
IDIOMAS     PT (NATIVO) · EN (B1)
[ VER CURRÍCULO ]  [ BAIXAR PDF ↓ ]
```

### Card com cantos em colchete (estilo SLX)
Usado para o bloco "Em resumo"/"Áreas de atuação". Sem borda completa: só **4 cantos em L** de 12px em `--line-strong`, com um label mono no topo, precedido por uma barra vertical `| EM RESUMO`.

### Grid de serviços/áreas (estilo SLX)
Grade 2 colunas com células separadas por linhas de 1px. Cada célula traz título Inter 500 + `→`, com descrição `--text-3` embaixo. No hover, fundo `--surface` e a seta desloca 4px.

### Blocos de área com ilustração (estilo Christen)
Alternância esquerda/direita: ilustração monocromática em linhas/pontos + label `NN · CATEGORIA` + título display + 1 parágrafo. Sugestões de arte própria:
- **Vídeos dos cards (Backend e Dados & BI):** os dois usam `LoopVideo.astro`, com o mesmo tratamento: quadro 4:3 em 960×720, preto elevado para `--stage` (#0b0b0b), H.264 sem áudio, e **cada arquivo termina com uma cópia do seu primeiro 1,2 s**. No site, duas cópias sobrepostas trocam com crossfade de opacidade de 0,9 s exatamente no ponto do loop: como o fim repete o começo, as duas mostram o mesmo quadro durante a troca. Como o H.264 arredonda o preto para 10 ou 12 (nunca o 11 de `--stage`), o card usa `mix-blend-mode: lighten` para o fundo da seção aparecer. Carregam perto da viewport e pausam fora dela. Com `prefers-reduced-motion` (ou sem JS) mostram só o poster. Se `--stage` mudar, gere os vídeos de novo.
- **Backend & APIs:** esfera de partículas (`public/videos/backend-sphere.mp4`, ~2,9 MB, loop de 11,4 s), de `referencias/esfera_particulas_suave.mp4`: só o trecho claro (2 s a 14,4 s, sem os fades de preto), recorte 4:3, último segundo mesclado com o primeiro (o fim emenda no começo), CRF 30.
- **Bancos de dados:** cilindros/tabelas em wireframe ou grade de pontos
- **Dados & BI:** placas/cubos em preto e branco (`public/videos/data-cubes.mp4`, ~1,4 MB), de `referencias/cubo_loop_pb.mp4` (10 s, já é um loop perfeito: o último quadro emenda no primeiro). Quadro 4:3 com 950 px de altura em volta das placas e laterais completadas com preto, para o esfumaçado das bordas não cortá-las. CRF 26, para manter a granulação.
- **Segurança:** malha/escudo em wireframe
- **Card de projeto com vídeo (Crypto Price Search):** no lugar da imagem, o painel do card mostra `public/videos/crypto-coin.mp4` (~1,9 MB, 720×720, CRF 28), de `referencias/moeda_bitcoin_prata_loop.mp4`: moeda girando uma volta completa em 12 s (já é um loop perfeito), recorte quadrado de 1000 px em volta da moeda e cópia do primeiro 1,2 s no fim. Usa o mesmo `LoopVideo` com `fit="contain"` e sem esfumaçar as bordas (o fundo do vídeo é preto puro, e o `lighten` deixa aparecer o `--ink` do card). O vídeo ocupa todo o painel e, embaixo dele, fica o título em display com a linha divisória, nas mesmas proporções do título desenhado nas imagens dos outros cards. Configurado pelo campo `video` (`src`, `poster`, `caption`) do projeto.
Gerar em SVG ou canvas, sempre em `--paper` com opacidades variadas.

### Skills
Grade de caixas com borda `--line`. Cada caixa tem cabeçalho mono (`BACKEND`, contador `08` à direita) e tags mono dentro. Tag: `padding: 2px 8px`, borda `--line`, uppercase. Abaixo, uma linha com "áreas de domínio" em Inter separadas por `·`.

### Experiência / Formação (linhas de tabela)
Cada item é uma linha com 3 colunas: período mono (`2026 — HOJE`) | cargo em display/Inter + organização em label | descrição + tags. Separadas por `--line`.

### Impacto / números
Grade de 3×2 com numeração mono `01`–`06` e um número/destaque grande em display (ex.: `25+ REPOSITÓRIOS`, `9 APIS REST`, `11 CERTIFICAÇÕES`), seguido de uma frase curta. Usar só números reais do `PORTFOLIO_DADOS.md`.

### Projetos
- Destaques: card grande com imagem/print em **escala de cinza** (`filter: grayscale(1)`) que ganha cor no hover. Traz label `NN / 09`, título, descrição, tags mono e links `REPO ↗` / `DEMO ↗`.
- Filtro no topo: botões mono `TODOS · BACKEND · DADOS · ESTUDOS`. O ativo tem sublinhado/borda.
- Lista secundária: linhas de tabela (nome | descrição | stack | `↗`).

### Contato
- Título display `VAMOS CONVERSAR`.
- E-mail grande em Inter com `↗`.
- Formulário em card com borda: labels mono numerados (`01 NOME`, `02 E-MAIL`, `03 MENSAGEM`). Inputs sem borda, só com linha inferior `--line`. Foco em `--accent`. Botão `ENVIAR MENSAGEM →`.
- Botões mono `GITHUB ↗`, `LINKEDIN ↗` e `WHATSAPP ↗`.

### Rodapé
- Ilustração de linhas/ondas sutil.
- **Nome gigante** `GUILHERME PAIVA` em `display-xl`, contorno ou `--text-4`.
- 4 colunas mono: Navegação · Social · Currículos · Local/horário.
- Linha final: `© 2026 GUILHERME PAIVA ALVES` | `FEITO COM ASTRO` | `VOLTAR AO TOPO ↑`.
- Indicador fixo de progresso de scroll `000%` → `100%` em mono, no canto inferior (estilo SLX).

### Botões e links
| Tipo | Estilo |
|---|---|
| Primário | Fundo `--paper`, texto `--ink`, mono uppercase `.75rem`, `letter-spacing .2em`, padding `14px 20px`, raio 0. Hover inverte (borda `--paper`, fundo transparente). |
| Secundário | Borda `--line-strong`, texto `--paper`. Hover: borda `--paper`. |
| Link de texto | Mono uppercase com `→` e sublinhado de 1px. Hover: seta anda 4px, cor `--accent`. |

### Detalhes "técnicos" decorativos (usar com moderação)
- Coordenadas/metadados mono nos cantos de seções (`23.5329° S, 46.7919° W`, horário local).
- Linhas de grade sutis de fundo (`--line` a 50%).
- Ruído/grain muito leve sobre o fundo (opacity ≤ .04).

## 7. Movimento

- **Princípio:** discreto e funcional. Nada de bounce.
- Easing padrão `cubic-bezier(.2, .7, .2, 1)`. Duração `.2s` para hover e `.6–.8s` para entradas.
- **Entrada de seções:** fade + translateY(16px), via `IntersectionObserver`, com stagger de 60ms entre itens.
- **Títulos display:** revelação por máscara (linha sobe de dentro de `overflow: hidden`).
- **Hero canvas:** partículas com movimento lento e contínuo (loop por delta time, ≤ 60fps, velocidade igual em qualquer taxa de atualização), reagindo levemente ao mouse. Pausa fora da tela e retoma de onde parou; resize não reinicia a simulação.
- **Scroll suave:** Lenis (`lerp` 0.1, carregado só no desktop) na roda do mouse/trackpad, e links internos deslizando até a seção. Desligado em telas só de toque (rolagem nativa) e com `prefers-reduced-motion`; teclado continua nativo. O menu mobile aberto trava o scroll.
- **Texto "decodificando":** labels mono podem "embaralhar" caracteres antes de assentar (uma vez, no load).
- `prefers-reduced-motion: reduce` desliga tudo o que for de movimento, deixando só o estado final. Única exceção: o canvas do hero continua animado (decisão do Guilherme), com o botão de pausar como controle (WCAG 2.2.2).

## 8. Responsividade

| Breakpoint | Ajustes |
|---|---|
| `< 640px` | 1 coluna. `display-xl` ~16vw. Grids 2 colunas viram 1. Canvas do hero continua animado, com menos partículas e resolução menor (DPR ≤ 1,5); o planeta fica à direita do título, abaixo do rótulo. Moldura removida. |
| `< 768px` | Nav vira `MENU` (os 4 links não cabem entre 640 e 768px). |
| `640–1024px` | Grids de 2 colunas. Ilustrações acima do texto. |
| `> 1024px` | Layout completo com alternância esquerda/direita e ficha técnica ao lado do Sobre. |

## 9. Imagens e ícones

- Prints de projetos: `.webp`, proporção 16:10, em escala de cinza por padrão.
- Ícones de tecnologia (`simple-icons`) **monocromáticos** em `--paper`, nunca nas cores das marcas.
- Ícones de interface (`lucide`) com stroke 1.5px. Setas preferencialmente como caracteres (`→ ↗ ↓`).
- Foto de perfil (quando houver): P&B, alto contraste, recorte quadrado com cantos em colchete.
- Favicon: monograma `GP` em Big Shoulders sobre `--ink`.
- OG image: fundo `--ink`, nome em display, subtítulo mono, uma linha da ilustração do hero.

## 10. Acessibilidade visual

- Foco visível: `outline: 1px solid var(--accent); outline-offset: 3px`.
- Texto em contorno (stroke) é **decorativo**: o nome real também existe em texto normal (ou `aria-label`).
- Canvas e ilustrações com `aria-hidden="true"`.
- Área de toque mínima de 44px no mobile.
