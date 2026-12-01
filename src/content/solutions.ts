/**
 * Os quatro pilares de soluções (brand/posicionamento.md › Portfólio).
 * Organizam a conversa; não limitam os projetos que a Kodar aceita.
 */
export type SolutionId = "gestao" | "vendas" | "produtos" | "automacao";

export type Solution = {
  id: SolutionId;
  title: string;
  /** Frase curta da aba. */
  short: string;
  /** Benefício principal. */
  benefit: string;
  text: string;
  examples: readonly string[];
  cta: string;
  whatsappMessage: string;
};

export const solutions: readonly Solution[] = [
  {
    id: "gestao",
    title: "Gestão e eficiência",
    short: "Sistemas, ERP, CRM e indicadores",
    benefit: "Sua operação organizada, sob controle e com menos retrabalho.",
    text: "Sistemas web feitos para o jeito que a sua empresa trabalha: pedidos, estoque, documentos, clientes e indicadores no mesmo lugar.",
    examples: [
      "Sistemas de gestão e ERP",
      "CRM",
      "Gestão de processos",
      "Gestão documental",
      "Dashboards e indicadores",
      "Ferramentas administrativas e operacionais",
    ],
    cta: "Conversar sobre gestão",
    whatsappMessage: "Olá, Kodar! Quero conversar sobre um sistema de gestão para o meu negócio.",
  },
  {
    id: "vendas",
    title: "Vendas e crescimento",
    short: "Canais de venda e atendimento",
    benefit: "Mais oportunidades de negócio e um caminho claro até a venda.",
    text: "Do site que apresenta a sua empresa à plataforma que recebe pedidos e acompanha cada cliente até o fechamento.",
    examples: [
      "Sites institucionais",
      "Landing pages",
      "E-commerce",
      "Plataformas comerciais",
      "Sistemas de atendimento",
      "Acompanhamento de vendas",
    ],
    cta: "Conversar sobre vendas",
    whatsappMessage: "Olá, Kodar! Quero conversar sobre vendas e atendimento no meu negócio.",
  },
  {
    id: "produtos",
    title: "Produtos digitais",
    short: "Aplicativos, SaaS e portais",
    benefit: "A sua ideia funcionando como um produto de verdade.",
    text: "Aplicativos, plataformas e portais pensados desde o início para ter usuários reais, crescer e evoluir.",
    examples: [
      "Aplicativos mobile",
      "Plataformas SaaS",
      "Portais de clientes e fornecedores",
      "Plataformas web",
      "Produtos digitais personalizados",
    ],
    cta: "Conversar sobre a minha ideia",
    whatsappMessage: "Olá, Kodar! Tenho uma ideia de produto digital e quero conversar.",
  },
  {
    id: "automacao",
    title: "Automação e inteligência",
    short: "Integrações, APIs e IA",
    benefit: "Menos tarefa manual, ferramentas conectadas e mais tempo para o que importa.",
    text: "Integrações entre os sistemas que você já usa, tarefas repetitivas que acontecem sozinhas e IA aplicada onde ela faz diferença de verdade.",
    examples: [
      "Automação de processos",
      "Integrações entre sistemas",
      "Desenvolvimento e integração de APIs",
      "IA aplicada ao negócio",
      "Tarefas repetitivas automatizadas",
      "Informações centralizadas",
    ],
    cta: "Conversar sobre automação",
    whatsappMessage: "Olá, Kodar! Quero automatizar processos e integrar sistemas.",
  },
];

/** Palavras da faixa em movimento abaixo do hero: software primeiro, sites por último. */
export const capabilities = [
  "Sistemas de gestão",
  "ERP",
  "CRM",
  "Aplicativos",
  "Plataformas SaaS",
  "Portais de clientes",
  "Dashboards",
  "Integrações e APIs",
  "Automação de processos",
  "IA aplicada",
  "E-commerce",
  "Sites e landing pages",
] as const;
