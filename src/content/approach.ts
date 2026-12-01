/**
 * Jeito de trabalhar da Kodar: diferenciais, etapas, parceria depois da entrega e "Sobre".
 * Textos de brand/conteudo-site.md; regras comerciais em docs/MODELO-COMERCIAL.md.
 */

export type Differential = { title: string; text: string; primary?: boolean };

export const differentials: readonly Differential[] = [
  {
    title: "Entende o negócio antes do código",
    text: "A conversa começa pelos seus objetivos, processos e clientes. A tecnologia vem depois, como meio para chegar lá.",
    primary: true,
  },
  {
    title: "Executa da ideia à produção",
    text: "Entendimento, planejamento, design, desenvolvimento, implantação e suporte com a mesma equipe. Você não precisa coordenar fornecedores.",
    primary: true,
  },
  {
    title: "Desenvolvimento personalizado",
    text: "Cada solução parte das suas regras, do seu fluxo e de quem vai usar no dia a dia.",
  },
  {
    title: "Atendimento próximo",
    text: "Você fala com quem está construindo, acompanha a evolução e participa das decisões.",
  },
  {
    title: "Continuidade depois da entrega",
    text: "O relacionamento não termina na entrega. A gente pode seguir cuidando, ajustando e evoluindo o software.",
  },
];

export type Step = {
  icon: "entendimento" | "planejamento" | "desenvolvimento" | "implantacao" | "acompanhamento";
  title: string;
  text: string;
  deliverable: string;
};

export const steps: readonly Step[] = [
  {
    icon: "entendimento",
    title: "Entendimento",
    text: "A gente conversa sobre o negócio, os desafios, os objetivos e o que precisa mudar.",
    deliverable: "Necessidade clara",
  },
  {
    icon: "planejamento",
    title: "Planejamento",
    text: "A gente define com você a solução, as funcionalidades, o escopo, as etapas e o investimento.",
    deliverable: "Proposta por escrito",
  },
  {
    icon: "desenvolvimento",
    title: "Desenvolvimento",
    text: "O software é construído em etapas organizadas, e você acompanha cada evolução.",
    deliverable: "Versões para validar",
  },
  {
    icon: "implantacao",
    title: "Implantação",
    text: "A solução entra em funcionamento e a gente orienta quem vai usar.",
    deliverable: "Software em uso",
  },
  {
    icon: "acompanhamento",
    title: "Acompanhamento",
    text: "Suporte, hospedagem, manutenção e evolução, conforme as condições contratadas.",
    deliverable: "Parceria contínua",
  },
];

export const partnership = {
  benefits: [
    {
      title: "Uma referência técnica para recorrer",
      text: "Quando surgir uma dúvida ou um problema, você sabe com quem falar.",
    },
    {
      title: "Software sempre funcionando",
      text: "Hospedagem, monitoramento, correções e atualizações cuidadas por quem conhece o sistema.",
    },
    {
      title: "Adaptação às novas necessidades",
      text: "Quando a operação muda, o software pode mudar junto.",
    },
    {
      title: "Melhorias planejadas",
      text: "Novas funcionalidades pensadas de acordo com o crescimento do negócio.",
    },
    {
      title: "Relacionamento de longo prazo",
      text: "Uma parceira que acompanha a história do seu negócio, não só um projeto.",
    },
  ],
  note: "O que entra no acompanhamento mensal é definido em contrato. Novas funcionalidades, integrações e ampliações de escopo são combinadas à parte.",
  /** Histórico de versões ilustrativo (visual da seção). */
  changelog: [
    { version: "v1.0", title: "Sistema implantado", tag: "Implantação" },
    { version: "v1.1", title: "Ajustes a partir do uso real", tag: "Manutenção" },
    { version: "v1.2", title: "Novo relatório de vendas por região", tag: "Melhoria" },
    { version: "v2.0", title: "Integração com a loja online", tag: "Evolução" },
  ],
} as const;

export const about = {
  paragraphs: [
    "A Kodar é uma software house que desenvolve software sob medida para empresas e empreendedores. O nome vem de codar, o jeito brasileiro de dizer programar.",
    "O jeito de trabalhar é simples: entender o negócio, construir a solução certa e acompanhar a evolução dela. Com proximidade, responsabilidade e cuidado técnico em cada etapa.",
  ],
  principles: [
    { title: "Entender", text: "Contexto, objetivos e rotina antes de qualquer linha de código." },
    { title: "Construir", text: "A solução certa para o momento, feita com qualidade." },
    { title: "Acompanhar", text: "Suporte e evolução enquanto o negócio cresce." },
  ],
} as const;
