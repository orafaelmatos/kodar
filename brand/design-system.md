# Design system

Como os tokens da marca viram interface na landing page. Valores brutos ficam em [`tokens.json`](tokens.json); este documento registra **decisões e componentes**. Cores, tipografia, espaço e movimento têm documento próprio:

[cores.md](cores.md) · [tipografia.md](tipografia.md) · [espaco-e-formas.md](espaco-e-formas.md) · [movimento.md](movimento.md) · [iconografia.md](iconografia.md)

## Direção visual

A Kodar combina a **criatividade de um estúdio digital** com a **credibilidade de uma software house**:

- fundo quase preto, profundidade por cena 3D, brilhos radiais de menta e bordas `line`;
- **interfaces de software como prova visual**: sistemas, painéis, aplicativos, fluxos de automação e histórico de versões, sempre identificados como ilustrativos quando não forem reais;
- tipografia grande em peso regular, rótulos em mono, poucos elementos por bloco;
- layouts alternados (lista editorial, vitrine com abas, tabela de projetos, grade assimétrica, etapas em colunas, painel), para não repetir cartões genéricos em toda seção;
- sem numeração decorativa (01, 02…): a ordem, quando importa, aparece pela composição (linha de etapas).

O reposicionamento **não** mudou logo, paleta-base nem fontes. Ver a análise da paleta em [cores.md](cores.md).

## Tokens

| Família | Origem | Como usar |
| --- | --- | --- |
| Cores | `tokens.json › color` | Classes Tailwind (`bg-surface`, `text-ink-muted`, `border-line`…) ou `var(--menta)` no CSS |
| Tipografia | `tokens.json › type` | `font-display`, `text-display-xl`, `text-heading`, `text-body`, utilitário `label` |
| Espaço | `tokens.json › spacing` | Escala `1, 2, 4, 6, 10, 16` do Tailwind ou `var(--space-1…6)` |
| Cantos | `tokens.json › radius` | `rounded-sm/md/lg/pill` ou `var(--radius-*)` |
| Movimento | `tokens.json › motion` | `var(--motion-ease-out)`, `var(--motion-ease-soft)`, `var(--motion-ease-reveal)`, `var(--motion-fast/base/slow)` |
| Layout | `tokens.json › layout` | `var(--layout-container)` (1200px), `var(--layout-header)` (1280px), `var(--layout-text)` (40rem) |

`npm run brand` gera tudo em `src/styles/tokens.css`. Não escreva hex, curvas `cubic-bezier` ou larguras máximas soltas nos componentes.

## Breakpoints e container

| Nome | Largura | Uso |
| --- | --- | --- |
| celular | até 639px | uma coluna; título do hero sem quebras forçadas |
| `sm` | 640px | CTA aparece no topo; benefícios em duas colunas |
| `md` | 768px | vitrine com quatro abas em linha; grades de 2 colunas |
| `lg` | 1024px | navegação completa; layouts em duas colunas; linha do tempo horizontal |
| `xl` | 1280px | topo com navegação perfeitamente centralizada |

Container: `.container-page` (largura máxima `--layout-container`, margem lateral de 16px no celular e 32px do tablet em diante). Seções: `.section` (96px de respiro vertical no celular, 128px do tablet em diante).

## Componentes

| Componente | Arquivo | Regras |
| --- | --- | --- |
| **Button** | `src/components/ui/Button.tsx` | Pílula, altura mínima 48px. Primário `bg-menta text-on-brand` com luz menta; secundário em vidro escuro com borda. Um primário por tela. Texto rola letra a letra no hover. |
| **Link de texto** | `.text-link` (globals.css) | `menta-forte`, 600, seta que se desloca no hover, área de toque de 44px. Para ações secundárias e CTAs contextuais. |
| **SectionHeader** | `src/components/ui/SectionHeader.tsx` | Eyebrow em `label` menta (sem numeração) + `h2` em `text-display-l` com entrada palavra a palavra + texto de apoio. Centralizado por padrão; `align="start"` em layouts de duas colunas. |
| **Badge** | `src/components/ui/Badge.tsx` | Selo em pílula com `label`. `live` (ponto menta pulsando) para projeto em produção; `concept` (ponto tracejado) para exemplo ilustrativo; `neutral` para rótulos. |
| **Vitrine com abas** | `Solutions.tsx` + `.showcase-*` | Abas acessíveis (setas, Home, End), progresso automático só com a seção visível e pausa com mouse/foco. 2×2 no celular, 4 em linha a partir de `md`. |
| **Interfaces ilustrativas** | `src/components/mockups/ProductMockups.tsx` + `src/styles/mockups.css` | HTML e CSS com tokens; escalam com `cqw` dentro do palco. Sempre com a legenda "Interfaces ilustrativas". |
| **Tabela de projetos** | `.cases`, `.case-row` (Projects.tsx) | Mesmas quatro colunas em toda linha: projeto (ícone do pilar, pilar, nome, contexto), necessidade, o que é construído (com funcionalidades em chips discretos) e o que muda. Cabeçalho das colunas aparece uma vez no desktop; no celular cada célula mostra o próprio rótulo. Selo "Cenários ilustrativos" uma vez, no topo. Projeto real publicado aparece acima, em `.case-featured`. |
| **Lista editorial** | `.need` (Needs.tsx) | Linhas com ícone em caixa, título, exemplo e destino; hover com luz menta da esquerda. |
| **Etapas** | `.steps`, `.step` (Process.tsx) | Painel com cinco colunas em `subgrid`: ícone + linha de ligação, título, texto e "Você recebe", alinhados entre as etapas. A ordem é mostrada pela linha que acende em sequência, sem números. Vertical no celular, horizontal a partir de `lg`. |
| **Histórico de versões** | `.changelog` (Partnership.tsx) | Versões em mono, entrada mais recente destacada, legenda "Exemplo ilustrativo". |
| **Painéis** | `.about-panel`, `.cta-panel` | `rounded-lg`, borda `line`, brilho radial; colchetes da marca sangrando para fora. |
| **Logo / Colchetes** | `src/components/brand/` | Ver [logo.md](logo.md) e [espaco-e-formas.md](espaco-e-formas.md). |

## Estados interativos

- **Hover:** mudança de cor (`ink-muted → ink`), borda ganhando menta ou deslocamento curto (2–4px). Nunca só a cor para comunicar estado.
- **Foco:** anel sólido de 2px em `menta-forte` com afastamento de 3px, global.
- **Ativo:** botões reduzem a 98%.
- **Selecionado:** abas com fundo elevado e barra de progresso menta; `aria-selected`.
- **Desabilitado:** opacidade 50% e cursor `not-allowed`.

## Sombras e gradientes

- Profundidade vem de `surface-raised` sobre `surface` e de bordas `line`.
- Sombras só em elementos flutuantes (botão fixo de WhatsApp) e a luz menta sob o botão primário.
- Gradientes permitidos: brilhos radiais de **uma** cor (menta ou noite) sobre o fundo, e o esmaecimento para `surface`. Proibido gradiente entre várias cores.

## Ícones

Lucide (`lucide-react`), traço de 1.8 a 2px. Detalhes e ícones por pilar em [iconografia.md](iconografia.md).

## Acessibilidade

- Contraste mínimo de 4.5:1 em texto (pares verificados em [cores.md](cores.md)).
- Todo conteúdo e todo contato funcionam sem a cena 3D e sem animação.
- `prefers-reduced-motion`: animações contínuas param; interfaces mostram o primeiro quadro; abas não avançam sozinhas.
- Elementos decorativos com `aria-hidden`; botões só com ícone têm `aria-label`.
