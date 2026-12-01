# Marca Kodar

Tudo o que define a marca Kodar, organizado para quem desenvolve o site (pessoas e agentes de IA). **Esta pasta é a fonte da verdade**: o código lê daqui e nada de marca deve ser inventado fora dela.

## Resumo em uma tela

| | |
| --- | --- |
| **Nome** | Kodar (vem de *codar*, "programar" no jeito brasileiro) |
| **Categoria** | Software house especializada em desenvolvimento sob medida |
| **Posicionamento** | Software sob medida para negócios que querem evoluir. |
| **Papel** | Parceira tecnológica de empresas, da ideia à evolução do software |
| **Pilares** | Gestão e eficiência · Vendas e crescimento · Produtos digitais · Automação e inteligência |
| **Assinatura** | Tecnologia com gente por trás. |
| **Personalidade** | Próxima e humana no jeito de falar; futurista no jeito de parecer |
| **Logo** | Colchete: o braço do "k" é um `<` em menta, solto da haste |
| **Cores-chave** | noite `#0D1424` · menta `#14C9A1` · coral `#FF6B4A` (pouco) |
| **Fontes** | Sora (títulos) · DM Sans (texto) · JetBrains Mono (rótulos e código) |
| **Grafismo** | Colchetes `<` repetidos, traço 9, 45°, passo de 40px |
| **Domínio** | kodarsoft.com / kodarsoft.com.br |

## Índice

| Arquivo | Conteúdo |
| --- | --- |
| [posicionamento.md](posicionamento.md) | **Estratégia:** propósito, missão, visão, valores, posicionamento, público e ICP, pilares, diferenciais, comunicação |
| [tom-de-voz.md](tom-de-voz.md) | Como a Kodar escreve, slogans, exemplos e glossário |
| [logo.md](logo.md) | Logo Colchete: versões, área de proteção, tamanhos, o que não fazer |
| [cores.md](cores.md) | Paleta, tokens, contrastes e proporções |
| [tipografia.md](tipografia.md) | Fontes, escala tipográfica e uso |
| [espaco-e-formas.md](espaco-e-formas.md) | Espaçamento, cantos, bordas e o grafismo de colchetes |
| [movimento.md](movimento.md) | Direção de animação, interação, acessibilidade e escultura 3D |
| [iconografia.md](iconografia.md) | Estilo de ícones |
| [aplicacoes.md](aplicacoes.md) | Cartão, assinatura de e-mail, avatar e imagem de compartilhamento |
| [design-system.md](design-system.md) | Direção visual, tokens, breakpoints, componentes e estados |
| [conteudo-site.md](conteudo-site.md) | Jornada da landing page, textos, estratégia de conversão e SEO |
| [tokens.json](tokens.json) | **Fonte única dos tokens** (cores, tipografia, espaço, cantos, movimento, layout) |

Modelo comercial e valores de referência ficam em [`docs/MODELO-COMERCIAL.md`](../docs/MODELO-COMERCIAL.md), um documento interno que não é servido pelo site.

## Fonte da verdade por assunto

| Assunto | Documento |
| --- | --- |
| Quem a Kodar é, para quem, o que oferece | [posicionamento.md](posicionamento.md) |
| Como a Kodar escreve | [tom-de-voz.md](tom-de-voz.md) |
| O que a página diz e por quê | [conteudo-site.md](conteudo-site.md) |
| Preços, mensalidade e pendências contratuais | [`docs/MODELO-COMERCIAL.md`](../docs/MODELO-COMERCIAL.md) |
| Como a interface é montada | [design-system.md](design-system.md) |
| Valores de cor, fonte, espaço e movimento | [tokens.json](tokens.json) |
| Textos implementados | `src/content/` e `src/config/site.ts` |

## Arquivos

```
brand/
├── tokens.json                 fonte única dos tokens → gera src/styles/tokens.css
├── assets/
│   ├── logos/                  SVGs oficiais (copiados para public/brand/logos)
│   │   ├── kodar-horizontal.svg            símbolo + wordmark, fundo claro
│   │   ├── kodar-horizontal-negativo.svg   símbolo + wordmark, fundo escuro
│   │   ├── kodar-wordmark.svg              só o nome, fundo claro
│   │   ├── kodar-wordmark-negativo.svg     só o nome, fundo escuro
│   │   └── kodar-simbolo.svg               ícone quadrado
│   └── social/
│       ├── avatar-1080.png                 foto de perfil (fundo noite)
│       ├── avatar-1080-claro.png           foto de perfil alternativa (fundo claro)
│       └── og-image-1200x630.png           imagem de compartilhamento de links
└── fonts/                      Sora, DM Sans e JetBrains Mono (variáveis, woff2, licença OFL)
```

## Como mudar algo da marca

1. Edite o documento `.md` correspondente e, se for um valor (cor, tamanho, fonte), o `tokens.json`.
2. Rode `npm run brand` para regenerar `src/styles/tokens.css` e copiar os logos para `public/`.
3. Nunca coloque cores ou tamanhos soltos no código: use as classes do Tailwind geradas pelos tokens.
