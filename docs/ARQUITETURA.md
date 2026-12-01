# Arquitetura

Este projeto é dedicado à landing page institucional da Kodar (software house de desenvolvimento sob medida) e à sua marca, documentada em `brand/`. Cada cliente é desenvolvido em um projeto e repositório próprios.

## Stack

| Camada | Escolha | Observação |
| --- | --- | --- |
| Framework | **Next.js 16** (App Router) + **React 19** | Landing page institucional com exportação estática |
| Linguagem | **TypeScript** (strict) | Alias `@/*` → `src/*` |
| Estilo | **Tailwind CSS 4** | Tema gerado a partir de `brand/tokens.json` |
| Fontes | `next/font/local` | Sora, DM Sans e JetBrains Mono auto-hospedadas em `brand/fonts/` |
| Qualidade | ESLint (config Next) + Prettier (com ordenação de classes Tailwind) | `npm run lint`, `npm run format` |
| Publicação | Export estático (`output: "export"`) | `npm run build` gera `out/`, pronta para hospedagem estática. `npm start` serve essa pasta localmente |

## Estrutura de pastas

```
kodar/
├── brand/                     FONTE DA VERDADE DA MARCA (docs + tokens + logos + fontes)
├── docs/
│   ├── ARQUITETURA.md         este arquivo
│   ├── MODELO-COMERCIAL.md    modelo comercial e pendências contratuais (interno)
│   └── ROADMAP.md             próximos passos e pendências
├── public/
│   └── brand/logos/           cópia gerada de brand/assets/logos (não edite)
├── scripts/
│   └── build-brand.mjs        brand/tokens.json → src/styles/tokens.css + copia logos
├── src/
│   ├── app/                   rotas (App Router)
│   │   ├── layout.tsx         <html lang="pt-BR">, fontes, metadados/SEO
│   │   ├── page.tsx           landing page, composição das seções e JSON-LD
│   │   ├── globals.css        Tailwind + tokens + estilos base da marca
│   │   ├── icon.svg           favicon (símbolo)
│   │   ├── apple-icon.png     ícone iOS 180px
│   │   ├── opengraph-image.png imagem de compartilhamento 1200×630
│   │   └── opengraph-image.alt.txt texto alternativo da imagem de compartilhamento
│   ├── components/
│   │   ├── brand/             primitivos da marca: Logo, Chevrons
│   │   ├── layout/            Header, Footer, FloatingWhatsApp, MotionDirector, AnalyticsDirector
│   │   ├── mockups/           interfaces ilustrativas dos pilares (decorativas)
│   │   ├── sections/          seções da home
│   │   ├── three/             cena 3D do hero (Three.js)
│   │   └── ui/                Button, SectionHeader, Badge, SplitWords, WhatsAppIcon
│   ├── content/               needs, solutions, projects, approach, faq (dados tipados)
│   ├── lib/
│   │   └── analytics.ts       eventos de conversão (dataLayer, sem rastreador externo)
│   ├── demos/                 demos de clientes por nicho (ver src/demos/README.md)
│   ├── config/
│   │   ├── site.ts            nome, slogan, navegação, contatos, WhatsApp
│   │   └── fonts.ts           fontes da marca (next/font/local)
│   └── styles/
│       ├── tokens.css         GERADO — variáveis CSS + @theme do Tailwind
│       └── mockups.css        estilos das interfaces ilustrativas (importado por globals.css)
├── AGENTS.md / CLAUDE.md      contexto para agentes de IA
└── README.md
```

### Onde colocar o que vier

| Tipo | Pasta | Exemplo |
| --- | --- | --- |
| Primitivos de UI reutilizáveis | `src/components/ui/` | `Button.tsx`, `SectionHeader.tsx`, `Badge.tsx` |
| Seções da home | `src/components/sections/` | `Hero.tsx`, `Needs.tsx`, `Solutions.tsx`, `Projects.tsx`, `Faq.tsx` |
| Layout global | `src/components/layout/` | `Header.tsx`, `Footer.tsx`, `MotionDirector.tsx` |
| Conteúdo estruturado | `src/content/` | `solutions.ts`, `projects.ts`, `faq.ts` (dados tipados, textos de `brand/conteudo-site.md`) |
| Imagens de projetos reais | `public/projects/<id>/` | `tela-principal.webp` (16:10, sem dados pessoais) |
| Funções utilitárias | `src/lib/` | `analytics.ts` |

## Fluxo dos tokens da marca

```
brand/tokens.json ──(npm run brand)──► src/styles/tokens.css ──► globals.css ──► classes Tailwind
                                          ├─ :root            variáveis claras (--surface, --menta…)
                                          ├─ dark             tema escuro (sistema ou data-theme="dark")
                                          └─ @theme inline    bg-surface, text-ink, font-display, text-display-xl, rounded-md…
```

- `npm run brand` roda sozinho antes de `dev` e `build` (`predev`/`prebuild`).
- **Nunca edite `src/styles/tokens.css` nem `public/brand/`**: eles são sobrescritos.
- Para criar uma cor nova, adicione-a em `brand/tokens.json` com valor claro, valor escuro e `usage`, e documente em `brand/cores.md`.
- `motion` e `layout` viram só variáveis CSS (`--motion-*`, `--layout-*`), usadas em `globals.css` e `mockups.css`. Decisões de componentes: `brand/design-system.md`.

## Convenções

- **Idioma:** conteúdo e documentação em português (pt-BR); código (nomes de componentes, variáveis, funções) em inglês. Tokens mantêm os nomes da marca (`menta`, `noite`, `papel`).
- **Componentes:** um por arquivo, nome em PascalCase, export nomeado. Server Components por padrão; `"use client"` só quando houver interação (menu mobile, acordeão com estado).
- **Estilo:** só classes do Tailwind geradas pelos tokens. Proibido hex solto, `px` arbitrário fora da escala ou fonte fora das três da marca.
- **Textos:** sigam `brand/tom-de-voz.md`. Contatos e links vêm de `src/config/site.ts`, nunca escritos direto no componente.
- **Acessibilidade:**
  - contraste mínimo de 4.5:1;
  - foco visível (já global);
  - `aria-label` em botões só com ícone;
  - respeito a `prefers-reduced-motion`;
  - acordeão com `<details>`/`<summary>` ou com ARIA correto.
- **Imagens:** `next/image`, formato WebP/AVIF, `alt` descritivo em português.
- **SEO:** metadados por página com `export const metadata`; títulos seguem o template `%s | Kodar`. Title e description da home vêm de `site.seo`.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor local em http://localhost:3000 (gera os tokens antes) |
| `npm run build` | Build de produção |
| `npm start` | Serve `out/` localmente; execute a build primeiro |
| `npm run brand` | Regenera tokens e logos a partir de `brand/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | Checagem de tipos |
| `npm run format` | Formata com Prettier |

## Landing page

- Tema escuro fixo (`data-theme="dark"` em `layout.tsx`).
- Seções em `src/components/sections/`, na ordem: `Hero`, `Marquee`, `Needs`, `Solutions`, `Projects`, `Differentials`, `Process`, `Partnership`, `About`, `Faq`, `FinalCta`. A jornada e os textos estão explicados em `brand/conteudo-site.md`.
- Header, rodapé, botão fixo de WhatsApp, controle de movimento e analytics ficam em `src/components/layout/`.
- Conteúdo tipado em `src/content/`: `needs.ts`, `solutions.ts` (pilares e faixa), `projects.ts` (projetos reais e cenários ilustrativos), `approach.ts` (diferenciais, etapas, parceria e sobre) e `faq.ts`.
- WhatsApp é o contato principal; todos os links usam `whatsappUrl()`. O CTA principal tem texto único (`site.cta.primary`) e cada pilar tem mensagem própria.
- `robots.ts`, `sitemap.ts`, metadados de compartilhamento e JSON-LD (`ProfessionalService` e `FAQPage`) compõem o SEO técnico. `NEXT_PUBLIC_SITE_URL` define a origem antes da build.

### Projetos reais

- `src/content/projects.ts` separa `productionProjects` (reais) de `conceptProjects` (cenários ilustrativos).
- Um projeto real só aparece com `published: true`. `publishedProjects()` faz a build falhar se ele ainda tiver campos `[pendente]` ou nenhuma funcionalidade.
- Com pelo menos um projeto real publicado, o título da seção muda para "Projetos que já saíram do papel." e os cenários passam a aparecer abaixo, como exemplos.

### Analytics

- `src/lib/analytics.ts` + `AnalyticsDirector.tsx`: um único ouvinte de clique registra os elementos com `data-track` (use `trackProps(evento, seção, detalhe)`) e todo link para `wa.me`.
- Eventos: `cta_click`, `whatsapp_click`, `solution_interest`, `project_interaction`. Cada um leva a seção de origem e, se houver, `utm_source`, `utm_medium`, `utm_campaign` e o domínio de referência.
- Os eventos vão para `window.dataLayer` e para o evento `kodar:track`. **Nenhum dado sai do navegador** até uma ferramenta ser instalada. Ao escolher uma (Plausible, Umami ou GA4 via Tag Manager), avalie a LGPD e o aviso de cookies antes.

## Movimento e cena 3D

- `src/components/three/HeroScene.tsx` carrega `hero-scene.ts` (Three.js) por importação dinâmica, quando o navegador fica ocioso. A cena tem um fundo de fluido (shader), um arco de objetos 3D feitos com geometria própria (conversa, cursor, janela de sistema, colchete, gráfico, banco de dados e automação) e uma linha de luz; ela lê as cores das variáveis da marca e encaixa o arco na área `.hero-art`, acima do texto.
- `src/components/ui/SplitWords.tsx` quebra títulos em palavras para a entrada com desfoque; o `Button` faz o texto rolar letra a letra no hover.
- Desempenho: resolução limitada, cerca de 60 quadros por segundo em computadores e 30 em celulares, sem vidro com transmissão em aparelhos modestos, e pausa fora da tela ou com a aba oculta.
- Sem WebGL, os colchetes em SVG continuam no lugar. O conteúdo e os contatos não dependem da cena.
- `src/components/mockups/ProductMockups.tsx`: interfaces ilustrativas dos quatro pilares em HTML e CSS (`src/styles/mockups.css`).
- `MotionDirector.tsx` (sem interface) respeita `prefers-reduced-motion` (`<html data-motion>`) e revela elementos com `data-reveal`. Com movimento reduzido, as animações CSS param e a cena fica estática.
- `Solutions.tsx` é a vitrine com abas acessíveis (setas, Home e End); o progresso avança sozinho só com a seção na tela e pausa com o mouse ou o foco dentro dela. Links para `#solucao-<pilar>` (necessidades e rodapé) abrem a aba correspondente.
- Não há rolagem substituída nem cursor personalizado.

## Demos para clientes

- Rotas em `src/app/demo/`: painel interno (`/demo`) e uma página estática por cliente (`/demo/[slug]`, com `generateStaticParams` e `dynamicParams = false`). O layout marca tudo como noindex e o `robots.txt` bloqueia `/demo/`.
- `src/demos/` separa **dados do cliente** (`clients/`) de **visual do nicho** (`niches/<nicho>/`: textos, tema, template e peças interativas). Componentes comuns em `src/demos/components/` e base de estilo em `src/demos/styles/demos.css`, com variáveis `--d-*`.
- `npm run demo:new` (`scripts/new-demo.mjs`) cria o arquivo do cliente e o registra em `clients/index.ts`.
- As demos não seguem a marca Kodar (cores e fontes próprias por nicho); só a faixa `KodarBar` e o crédito do rodapé usam a marca.

