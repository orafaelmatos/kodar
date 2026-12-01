import {
  ArrowDownRight,
  ArrowUpRight,
  Cable,
  LayoutDashboard,
  Lightbulb,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { whatsappUrl } from "@/config/site";
import { needs, type Need } from "@/content/needs";
import { solutions } from "@/content/solutions";
import { trackProps } from "@/lib/analytics";

const icons: Record<Need["icon"], typeof Workflow> = {
  processos: Workflow,
  vendas: TrendingUp,
  dados: LayoutDashboard,
  automacao: Cable,
  ideia: Lightbulb,
};

/** "O que você quer melhorar no seu negócio?": o visitante se reconhece e vai ao pilar certo. */
export function Needs() {
  return (
    <section id="necessidades" className="section" aria-labelledby="needs-title">
      <div className="container-page needs-layout">
        <div className="needs-intro">
          <SectionHeader
            eyebrow="Por onde começar"
            titleId="needs-title"
            align="start"
            title={["O que você quer", { text: "melhorar no seu negócio?", className: "text-menta-forte" }]}
            lead="Você não precisa saber qual sistema quer. Comece pelo que está travando ou pelo que você quer fazer crescer."
          />
          <a
            href={whatsappUrl("Olá, Kodar! Quero contar o que preciso melhorar no meu negócio.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link needs-other"
            data-reveal
          >
            Não se viu aqui? Conte o que você precisa
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <ol className="needs-list">
          {needs.map((need, index) => {
            const Icon = icons[need.icon];
            const solution = solutions.find((item) => item.id === need.solution);
            return (
              <li key={need.title} data-reveal style={{ transitionDelay: `${index * 60}ms` }}>
                <a
                  href={`#solucao-${need.solution}`}
                  className="need"
                  {...trackProps("solution_interest", "necessidades", need.solution)}
                >
                  <span className="need-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="need-body">
                    <span className="need-title font-display">{need.title}</span>
                    <span className="text-body-s text-ink-muted">{need.example}</span>
                  </span>
                  <span className="need-go label">
                    {solution?.title}
                    <ArrowDownRight size={14} aria-hidden="true" />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
