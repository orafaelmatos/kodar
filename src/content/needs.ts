import type { SolutionId } from "./solutions";

/**
 * Situações da seção "O que você quer melhorar no seu negócio?" (#necessidades).
 * Misturam problemas e ambições; cada uma aponta para o pilar de soluções mais próximo.
 */
export type Need = {
  icon: "processos" | "vendas" | "dados" | "automacao" | "ideia";
  title: string;
  example: string;
  solution: SolutionId;
};

export const needs: readonly Need[] = [
  {
    icon: "processos",
    title: "Organizar processos e reduzir retrabalho",
    example: "Pedidos, tarefas e aprovações que hoje dependem de planilha, papel ou da memória de alguém.",
    solution: "gestao",
  },
  {
    icon: "vendas",
    title: "Vender mais e atender melhor",
    example: "Um canal de vendas que trabalha por você e um atendimento que não deixa cliente sem resposta.",
    solution: "vendas",
  },
  {
    icon: "dados",
    title: "Centralizar informações e decidir com dados",
    example: "Os números do negócio em um só lugar, atualizados, sem montar relatório na mão.",
    solution: "gestao",
  },
  {
    icon: "automacao",
    title: "Automatizar tarefas e conectar sistemas",
    example: "Ferramentas que conversam entre si e tarefas repetitivas que acontecem sozinhas.",
    solution: "automacao",
  },
  {
    icon: "ideia",
    title: "Tirar uma ideia ou um produto digital do papel",
    example: "Um aplicativo, uma plataforma ou um serviço novo que você quer lançar.",
    solution: "produtos",
  },
];
