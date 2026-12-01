import Image from "next/image";
import { ArrowUpRight, Cable, CircleCheck, LayoutDashboard, Smartphone, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site, whatsappUrl } from "@/config/site";
import { conceptProjects, publishedProjects, type Project } from "@/content/projects";
import { solutions, type SolutionId } from "@/content/solutions";
import { trackProps } from "@/lib/analytics";

const pillarIcons: Record<SolutionId, typeof Cable> = {
  gestao: LayoutDashboard,
  vendas: TrendingUp,
  produtos: Smartphone,
  automacao: Cable,
};

/** Colunas fixas de todo projeto: a mesma leitura, na mesma ordem, em todas as linhas. */
const columns = ["Projeto", "Necessidade", "O que é construído", "O que muda"] as const;

function CaseName({ project }: { project: Project }) {
  const Icon = pillarIcons[project.solution];
  const pillar = solutions.find((solution) => solution.id === project.solution)?.title;
  return (
    <div className="case-name">
      <span className="case-icon" aria-hidden="true">
        <Icon size={20} strokeWidth={1.8} />
      </span>
      <div>
        <p className="label text-menta-forte">{pillar}</p>
        <h3 className="font-display text-title">{project.name}</h3>
        <p className="text-body-s text-ink-muted">{project.context}</p>
      </div>
    </div>
  );
}

function CaseCells({ project }: { project: Project }) {
  return (
    <>
      <div className="case-cell">
        <p className="case-label">{columns[1]}</p>
        <p className="text-body-s text-ink-muted">{project.need}</p>
      </div>
      <div className="case-cell">
        <p className="case-label">{columns[2]}</p>
        <p className="text-body-s">{project.built}</p>
        <ul className="case-features" aria-label={`Funcionalidades de ${project.name}`}>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
      <div className="case-cell case-outcome">
        <p className="case-label">{columns[3]}</p>
        <p className="text-body-s">
          <CircleCheck size={16} aria-hidden="true" />
          {project.outcome}
        </p>
      </div>
    </>
  );
}

/**
 * Projetos (#projetos). Todos seguem a mesma estrutura em colunas: projeto, necessidade,
 * o que é construído e o que muda. Projetos reais publicados (src/content/projects.ts) aparecem
 * em destaque, com status e imagens; cenários ilustrativos ficam numa tabela identificada como tal.
 */
export function Projects() {
  const live = publishedProjects();
  const hasLive = live.length > 0;

  return (
    <section id="projetos" className="section" aria-labelledby="projects-title">
      <div className="container-page">
        <SectionHeader
          eyebrow="Projetos"
          titleId="projects-title"
          title={
            hasLive
              ? ["Projetos que já", { text: "saíram do papel.", className: "text-menta-forte" }]
              : ["Como uma necessidade", { text: "vira software.", className: "text-menta-forte" }]
          }
          lead={
            hasLive
              ? "Software em uso de verdade, do primeiro levantamento à operação do dia a dia."
              : "Três exemplos do caminho de um projeto: o que a empresa precisava, o que é construído e o que muda na rotina."
          }
        />

        {live.map((project) => (
          <article key={project.id} className="case-featured" data-reveal>
            <div className="case-featured-head">
              <CaseName project={project} />
              <div className="case-featured-meta">
                <Badge tone="live">{project.status}</Badge>
                <p className="text-body-s text-ink-muted">{project.relation}</p>
              </div>
            </div>
            <div className="case-row">
              <CaseCells project={project} />
            </div>
            {project.images.length > 0 ? (
              <div className="case-gallery">
                {project.images.map((image) => (
                  <Image
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    width={1600}
                    height={1000}
                    unoptimized
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                ))}
              </div>
            ) : null}
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                {...trackProps("project_interaction", "projetos", `${project.id}:demo`)}
              >
                Ver demonstração <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : null}
          </article>
        ))}

        <div className="cases" data-reveal>
          <div className="cases-note">
            <Badge tone="concept">Cenários ilustrativos</Badge>
            <p className="text-body-s text-ink-muted">
              Exemplos para mostrar o caminho de um projeto. Não representam clientes reais.
            </p>
          </div>
          <div className="cases-head case-row" aria-hidden="true">
            {columns.map((column) => (
              <span key={column} className="case-label">
                {column}
              </span>
            ))}
          </div>
          <ul className="cases-list">
            {conceptProjects.map((project) => (
              <li key={project.id} className="case case-row">
                <CaseName project={project} />
                <CaseCells project={project} />
              </li>
            ))}
          </ul>
        </div>

        <div className="projects-cta" data-reveal>
          <p className="text-body text-ink-muted">Tem um desafio parecido, ou bem diferente?</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
            {...trackProps("cta_click", "projetos")}
          >
            {site.cta.primary}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
