# Conteúdo do site

Estrutura, textos, estratégia de conversão e SEO da landing page de kodarsoft.com. Os textos implementados ficam em `src/content/` e `src/components/sections/`; este documento explica **o porquê** de cada bloco e é a referência para mudanças.

- Estratégia, público e pilares: [posicionamento.md](posicionamento.md)
- Como escrever: [tom-de-voz.md](tom-de-voz.md)
- Regras comerciais (interno): [`docs/MODELO-COMERCIAL.md`](../docs/MODELO-COMERCIAL.md)

## Jornada da página

A ordem segue o raciocínio do visitante: **o que é → isso é para mim? → o que pode ser feito → dá para confiar → como funciona → e depois? → quem é → dúvidas → conversa**.

| # | Seção | Âncora | Pergunta que responde | Arquivo de conteúdo |
| --- | --- | --- | --- | --- |
| — | Header | — | Onde estou e como falo com alguém? | `src/config/site.ts` (`nav`, `cta`) |
| — | Hero | `#inicio` | O que a Kodar faz, para quem e qual o próximo passo? | `Hero.tsx` |
| — | Faixa em movimento | — | Que tipo de coisa ela constrói? | `content/solutions.ts` (`capabilities`) |
| 01 | Por onde começar | `#necessidades` | Isso tem a ver com o meu negócio? | `content/needs.ts` |
| 02 | Soluções | `#solucoes` | O que pode ser construído? | `content/solutions.ts` |
| 03 | Projetos | `#projetos` | Já fizeram isso antes? Como fica na prática? | `content/projects.ts` |
| 04 | Diferenciais | `#diferenciais` | Por que a Kodar? | `content/approach.ts` (`differentials`) |
| 05 | Como funciona | `#como-funciona` | Como é o processo? Preciso chegar com tudo pronto? | `content/approach.ts` (`steps`) |
| 06 | Parceria | `#parceria` | E depois da entrega? | `content/approach.ts` (`partnership`) |
| 07 | Sobre | `#sobre` | Quem está por trás? Atendem a minha cidade? | `content/approach.ts` (`about`) |
| 08 | Dúvidas | `#duvidas` | Quanto custa, quanto tempo, tem mensalidade? | `content/faq.ts` |
| — | Chamada final | `#contato` | Como começo? | `FinalCta.tsx` |
| — | Rodapé | — | Contato, navegação e abrangência | `Footer.tsx` |

Botão fixo de WhatsApp aparece depois do hero.

## Textos de referência

### Header

- Links: Soluções · Projetos · Como funciona · Sobre · Dúvidas.
- CTA: **Conversar sobre meu projeto**. No celular, os links e o CTA ficam atrás do botão de menu.
- O topo usa só o wordmark; o símbolo aparece no rodapé, na chamada final e no favicon.

### Hero

- **Rótulo:** SOFTWARE HOUSE · DESENVOLVIMENTO SOB MEDIDA
- **Título:** Software sob medida para o seu negócio ir além.
  - Junta o posicionamento ("software sob medida para negócios que querem evoluir") com a direção criativa sugerida ("A gente constrói o software para ir além"), deixando claro em uma linha que a Kodar **desenvolve software**.
- **Texto:** A gente desenvolve sistemas, aplicativos e soluções digitais que melhoram processos, potencializam vendas e tiram ideias do papel.
- **Botões:** Conversar sobre meu projeto (WhatsApp) · Conhecer as soluções (âncora).
- **Nota:** Da primeira ideia à evolução do seu negócio.
- **Visual:** cena 3D com o caminho do negócio ao software (conversa, clique, interface de sistema, colchete da marca, gráfico, banco de dados e automação). O texto está no HTML e não depende da cena.

### 01 · Por onde começar

- **Título:** O que você quer melhorar no seu negócio?
- **Texto:** Você não precisa saber qual sistema quer. Comece pelo que está travando ou pelo que você quer fazer crescer.
- Cinco situações (problemas e ambições), cada uma levando ao pilar de soluções correspondente: organizar processos; vender mais e atender melhor; centralizar informações; automatizar e conectar sistemas; tirar uma ideia do papel.
- Link de escape: "Não se viu aqui? Conte o que você precisa".

### 02 · Soluções

- **Título:** Diferentes desafios. Software feito para cada um.
- Vitrine com quatro abas, uma por pilar (ordem: Gestão e eficiência, Vendas e crescimento, Produtos digitais, Automação e inteligência). Cada aba tem benefício, descrição, exemplos, um link de WhatsApp com mensagem própria e uma interface ilustrativa.
- Legenda obrigatória: "Interfaces ilustrativas. Nomes e números são exemplos."
- Sites e landing pages aparecem dentro de "Vendas e crescimento", sem aba própria.

### 03 · Projetos

- **Com projeto real publicado:** "Projetos que já saíram do papel." O projeto aparece em destaque, com selo de status ("Em produção"), contexto, necessidade, solução, funcionalidades, benefícios qualitativos, imagens reais e, se houver, link de demonstração.
- **Sem projeto real publicado (estado atual):** "Como uma necessidade vira software." Três **cenários ilustrativos** numa tabela com as mesmas colunas (projeto, necessidade, o que é construído, o que muda) e um selo único "Cenários ilustrativos", sem empresas reais.
- Regras: [`src/content/projects.ts`](../src/content/projects.ts) e checklist em [`docs/ROADMAP.md`](../docs/ROADMAP.md). O build falha se um projeto marcado como publicado tiver campos pendentes.

### 04 · Diferenciais

- **Título:** Mais do que desenvolver. Entender, construir e evoluir.
- **Texto:** reforça que a Kodar recomenda o que faz sentido, inclusive uma solução mais simples.
- Dois diferenciais principais em destaque (entender o negócio; executar da ideia à produção) e três de apoio (desenvolvimento personalizado, atendimento próximo, continuidade depois da entrega).
- Substitui a antiga comparação com geradores de sites. Não compare com concorrentes.

### 05 · Como funciona

- **Título:** Da primeira conversa ao software funcionando.
- **Texto:** Você não precisa chegar com tudo definido.
- Etapas: Entendimento · Planejamento · Desenvolvimento · Implantação · Acompanhamento, todas com a mesma estrutura (ícone, título, texto e "Você recebe"), sem numeração.

### 06 · Parceria

- **Título:** Seu negócio evolui. Seu software também pode.
- Cinco benefícios de ter a Kodar depois da implantação e uma nota obrigatória: o que entra no acompanhamento é definido em contrato; novas funcionalidades e ampliações são combinadas à parte.
- Visual: histórico de versões ilustrativo (v1.0 → v2.0), identificado como exemplo.

### 07 · Sobre

- **Título:** Tecnologia com gente por trás.
- A Kodar como marca independente (sem foto ou biografia do fundador), o significado do nome, o jeito de trabalhar (entender, construir, acompanhar) e a abrangência: base em Piracicaba (SP) e região, atendimento em todo o Brasil.
- Não informe tamanho de equipe, anos de mercado ou número de clientes.

### 08 · Dúvidas

Onze perguntas comerciais, em `src/content/faq.ts`. Respostas sem preço, prazo fixo ou condição contratual não definida. Também alimentam o JSON-LD `FAQPage`.

### Chamada final

- **Título:** O que a gente pode construir para o seu negócio?
- **Texto:** Conte o que você precisa melhorar, resolver ou criar. A gente ajuda a transformar isso em uma solução de software.
- **Botão:** Conversar sobre meu projeto.

### Rodapé

Símbolo, assinatura, resumo da empresa, navegação, pilares, WhatsApp, abrangência ("Piracicaba (SP) e região · Atendimento em todo o Brasil") e o wordmark grande. E-mail, redes sociais e CNPJ ficam de fora até serem confirmados: não crie links sem destino real.

## Estratégia de conversão

- **Objetivo único:** conversa qualificada pelo WhatsApp.
- **CTA principal padronizado:** "Conversar sobre meu projeto", com a mensagem "Olá, Kodar! Gostaria de conversar sobre um projeto para o meu negócio." (`site.contact.whatsappMessage`). Aparece no header, no hero, ao fim de Projetos e na chamada final, além do botão fixo.
- **CTAs contextuais:** cada pilar de soluções tem mensagem própria (ex.: "Quero automatizar processos e integrar sistemas"), para a conversa já começar qualificada.
- **Pontos de decisão:** necessidades (identificação), soluções (interesse), projetos (confiança) e dúvidas (objeções) levam ao contato sem repetir botões grandes em toda seção.
- **Analytics sem rastreador externo:** `src/lib/analytics.ts` registra `cta_click`, `whatsapp_click`, `solution_interest` e `project_interaction`, com seção de origem e UTM/referência quando existirem, em `window.dataLayer`. Nada é enviado para fora até uma ferramenta ser instalada (ver [`docs/ARQUITETURA.md`](../docs/ARQUITETURA.md)).

## SEO

- **Title:** Kodar | Desenvolvimento de Software e Sistemas Sob Medida
- **Description:** A Kodar desenvolve sistemas, aplicativos e soluções digitais sob medida para empresas que querem melhorar processos, potencializar vendas e transformar ideias em realidade. Atendimento em todo o Brasil.
- Os dois ficam em `site.seo` (`src/config/site.ts`) e alimentam `<title>`, Open Graph, Twitter e JSON-LD.
- **Termos trabalhados no texto, sem forçar:** software house, desenvolvimento de software, sistemas sob medida, desenvolvimento de aplicativos, software para empresas, automação de processos, sistemas personalizados, Piracicaba. Não há meta keywords.
- **Hierarquia:** um `h1` (hero), um `h2` por seção, `h3` em abas, cartões e etapas.
- **Técnico:** canonical `/`, `robots.txt` bloqueando `/demo/`, `sitemap.xml` só com a home, imagem de compartilhamento 1200×630 com texto alternativo (`opengraph-image.alt.txt`).
- **Dados estruturados:** `ProfessionalService` (nome, descrição, telefone, cidade-base, área atendida, pilares) e `FAQPage`. Sem avaliações, preços ou números não verificáveis.
- **Demos** (`/demo/*`) continuam `noindex` e fora do sitemap.
