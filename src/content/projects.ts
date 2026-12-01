import type { SolutionId } from "./solutions";

/**
 * Projetos da seção #projetos. Dois tipos, sempre identificados na página:
 *
 * - `production`: software real, em uso. Só aparece com `published: true`, e só depois de
 *   confirmar com o responsável pelo projeto que nome, textos e imagens podem ser divulgados.
 *   Nunca invente cliente, depoimento, número de usuários, resultado ou métrica.
 *   Imagens em `public/projects/<id>/` (WebP, 16:10, sem dados pessoais, credenciais ou
 *   informações confidenciais visíveis).
 * - `concept`: cenário ilustrativo, montado para mostrar como uma necessidade vira software.
 *   Aparece com o selo "Cenário ilustrativo" e não cita empresas reais.
 *
 * Checklist completo para publicar um projeto real: docs/ROADMAP.md › Projetos reais.
 */
type ProjectBase = {
  id: string;
  name: string;
  /** Segmento ou contexto, sem identificar o cliente sem autorização. */
  context: string;
  solution: SolutionId;
  need: string;
  built: string;
  features: readonly string[];
  /** Benefícios qualitativos. Sem números que não possam ser comprovados. */
  outcome: string;
};

export type ProductionProject = ProjectBase & {
  kind: "production";
  published: boolean;
  /** Como o projeto se relaciona com a Kodar (ex.: "Desenvolvido pela Kodar" ou
   *  "Experiência de desenvolvimento da equipe da Kodar", quando não foi contrato da Kodar). */
  relation: string;
  /** Status verificável, ex.: "Em produção desde 2024". */
  status: string;
  images: readonly { src: string; alt: string }[];
  /** Link público de demonstração, só se existir e for autorizado. */
  demoUrl?: string;
};

export type ConceptProject = ProjectBase & { kind: "concept" };

export type Project = ProductionProject | ConceptProject;

/** Marcador de campo ainda não preenchido. Projetos publicados não podem conter. */
const PENDING = "[pendente]";

export const productionProjects: readonly ProductionProject[] = [
  {
    // Candidato a projeto de destaque. Falta confirmar autorização, textos e imagens.
    id: "gestao-documental",
    kind: "production",
    published: false,
    name: "Sistema de gestão documental",
    context: PENDING,
    solution: "gestao",
    relation: PENDING,
    status: "Em produção",
    need: PENDING,
    built: PENDING,
    features: [],
    outcome: PENDING,
    images: [],
  },
];

export const conceptProjects: readonly ConceptProject[] = [
  {
    id: "pedidos-estoque",
    kind: "concept",
    name: "Pedidos e estoque no mesmo sistema",
    context: "Distribuidora",
    solution: "gestao",
    need: "Pedidos chegando por WhatsApp e telefone, estoque controlado em planilha e tempo perdido conferindo tudo.",
    built:
      "Um sistema web com cadastro de pedidos, baixa automática no estoque e um painel com o que precisa de atenção.",
    features: [
      "Pedidos com status",
      "Estoque atualizado a cada venda",
      "Alertas de reposição",
      "Painel de indicadores",
    ],
    outcome: "Menos conferência manual e informação confiável para decidir.",
  },
  {
    id: "portal-cliente",
    kind: "concept",
    name: "Portal do cliente com aplicativo",
    context: "Prestadora de serviços",
    solution: "produtos",
    need: "Clientes ligando para saber o andamento de cada serviço e documentos trocados por e-mail.",
    built:
      "Um portal e um aplicativo em que o cliente acompanha cada etapa, envia documentos e recebe avisos.",
    features: ["Acompanhamento por etapa", "Envio de documentos", "Notificações", "Área da equipe"],
    outcome: "Atendimento mais leve e cliente informado sem precisar perguntar.",
  },
  {
    id: "atendimento-ia",
    kind: "concept",
    name: "Atendimento integrado com IA",
    context: "Comércio",
    solution: "automacao",
    need: "Mensagens repetidas no WhatsApp e dados digitados duas vezes em sistemas diferentes.",
    built:
      "Uma integração que organiza os pedidos de atendimento, responde dúvidas frequentes com IA e envia os dados direto para o sistema de gestão.",
    features: [
      "Triagem de mensagens",
      "Respostas com IA revisadas pela equipe",
      "Integração por API",
      "Histórico centralizado",
    ],
    outcome: "Equipe focada nos casos que pedem atenção humana.",
  },
];

/** Projetos reais liberados para a página. Falha no build se algum publicado estiver incompleto. */
export function publishedProjects() {
  const ready = productionProjects.filter((project) => project.published);
  for (const project of ready) {
    const text = JSON.stringify(project);
    if (text.includes(PENDING) || project.features.length === 0)
      throw new Error(
        `Projeto "${project.id}" está publicado com campos pendentes (src/content/projects.ts).`,
      );
  }
  return ready;
}
