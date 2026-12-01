/**
 * Perguntas frequentes (#duvidas e JSON-LD FAQPage).
 * Respostas seguem docs/MODELO-COMERCIAL.md: sem preços, prazos fixos ou condições não definidas.
 */
export type FaqItem = { question: string; answer: string };

export const faq: readonly FaqItem[] = [
  {
    question: "Preciso saber exatamente qual sistema quero desenvolver?",
    answer:
      "Não. Muitos projetos começam com um problema ou uma ideia ainda solta. Na primeira conversa, a gente entende o seu contexto e ajuda a definir o que faz sentido construir, inclusive quando uma solução mais simples já resolve.",
  },
  {
    question: "Que tipos de software a Kodar desenvolve?",
    answer:
      "Sistemas de gestão, ERP e CRM, dashboards, portais, plataformas SaaS, aplicativos, e-commerce, sites, automações, integrações entre sistemas e soluções com IA. O ponto de partida é a necessidade do negócio, não o tipo de software.",
  },
  {
    question: "Quanto custa desenvolver um sistema?",
    answer:
      "Depende do escopo, da complexidade e da infraestrutura que o projeto pede. Depois de entender o que você precisa, a gente apresenta uma proposta com o que será entregue, as etapas e o investimento. A primeira conversa é sem compromisso.",
  },
  {
    question: "Como funciona o pagamento pelo desenvolvimento?",
    answer:
      "Em geral, existe um investimento inicial de implementação, que cobre entendimento, planejamento, desenvolvimento e implantação. As condições de pagamento ficam definidas na proposta de cada projeto.",
  },
  {
    question: "Existe uma mensalidade após a implantação?",
    answer:
      "Na maioria dos projetos, sim. A mensalidade cobre a continuidade da operação, como hospedagem, infraestrutura, suporte e manutenção, de acordo com o que for contratado. Assim o software continua funcionando e você tem a quem recorrer.",
  },
  {
    question: "O que está incluído na manutenção?",
    answer:
      "Depende do contrato. Costuma incluir hospedagem, monitoramento, correções, atualizações previstas e acompanhamento técnico. Novas funcionalidades, integrações e ampliações de escopo são combinadas à parte.",
  },
  {
    question: "Quanto tempo leva para desenvolver um projeto?",
    answer:
      "Varia com o tamanho e a complexidade. O prazo e as etapas ficam definidos no planejamento, antes do início, e você acompanha a evolução durante o desenvolvimento.",
  },
  {
    question: "Vocês conseguem integrar com sistemas que minha empresa já utiliza?",
    answer:
      "Em muitos casos, sim. A integração depende de como cada ferramenta permite a conexão, por exemplo por API. A gente avalia isso logo no começo e explica as possibilidades.",
  },
  {
    question: "Meu sistema poderá receber novas funcionalidades?",
    answer:
      "Sim. O software pode evoluir junto com o negócio. Cada nova funcionalidade é planejada e orçada conforme a necessidade.",
  },
  {
    question: "Vocês desenvolvem aplicativos e produtos digitais?",
    answer:
      "Sim. A gente desenvolve aplicativos, plataformas SaaS, portais e outros produtos digitais, da definição da ideia até a publicação e a evolução.",
  },
  {
    question: "Vocês atendem empresas de outras cidades?",
    answer:
      "Sim. A base comercial da Kodar fica em Piracicaba (SP), e o atendimento é para empresas de todo o Brasil, com reuniões por vídeo e conversa pelo WhatsApp.",
  },
];
