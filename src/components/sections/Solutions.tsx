"use client";

import { useEffect, useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { AppMock, FlowMock, SalesMock, SystemMock } from "@/components/mockups/ProductMockups";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { whatsappUrl } from "@/config/site";
import { solutions, type SolutionId } from "@/content/solutions";
import { track, trackProps } from "@/lib/analytics";

const mockups: Record<SolutionId, ComponentType> = {
  gestao: SystemMock,
  vendas: SalesMock,
  produtos: AppMock,
  automacao: FlowMock,
};

/**
 * Os quatro pilares em uma vitrine com abas: progresso que avança sozinho quando a seção está
 * na tela (e pausa com mouse ou foco dentro dela) e um palco com texto e interface ilustrativa.
 * Links para `#solucao-<id>` (necessidades, rodapé) abrem o pilar correspondente.
 */
export function Solutions() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const showcase = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const element = showcase.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const select = (hash: string) => {
      const index = solutions.findIndex((solution) => hash === `#solucao-${solution.id}`);
      if (index >= 0) setActive(index);
    };
    select(window.location.hash);
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#solucao-"]');
      if (link) select(link.getAttribute("href") ?? "");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function choose(index: number) {
    setActive(index);
    track("solution_interest", { location: "solucoes", label: solutions[index].id });
  }

  function advance() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive((current) => (current + 1) % solutions.length);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: solutions.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + solutions.length) % solutions.length;
    choose(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="solucoes" className="section" aria-labelledby="solutions-title">
      <div className="container-page">
        <SectionHeader
          eyebrow="Soluções"
          titleId="solutions-title"
          title={[
            "Diferentes desafios.",
            { text: "Software feito para cada um.", className: "text-ink-muted" },
          ]}
          lead="Quatro frentes para organizar a conversa. Na prática, cada projeto nasce do que o seu negócio precisa e pode juntar mais de uma."
        />

        <div ref={showcase} className="showcase" data-reveal data-inview={inView || undefined}>
          <div className="showcase-tabs" role="tablist" aria-label="Soluções" onKeyDown={onKeyDown}>
            {solutions.map((solution, index) => (
              <button
                key={solution.id}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`solucao-${solution.id}`}
                aria-selected={active === index}
                aria-controls={`panel-${solution.id}`}
                tabIndex={active === index ? 0 : -1}
                className="showcase-tab"
                onClick={() => choose(index)}
              >
                <span className="showcase-tab-title font-display">{solution.title}</span>
                <span className="showcase-tab-short text-body-s">{solution.short}</span>
                <span className="showcase-progress" aria-hidden="true">
                  {active === index ? <span onAnimationEnd={advance} /> : null}
                </span>
              </button>
            ))}
          </div>

          {solutions.map((solution, index) => {
            const Mockup = mockups[solution.id];
            return (
              <div
                key={solution.id}
                id={`panel-${solution.id}`}
                role="tabpanel"
                aria-labelledby={`solucao-${solution.id}`}
                hidden={active !== index}
                className="showcase-panel"
              >
                <div className="showcase-copy">
                  <h3 className="font-display text-heading">{solution.benefit}</h3>
                  <p className="text-body text-ink-muted">{solution.text}</p>
                  <ul className="showcase-list" aria-label={`Exemplos de ${solution.title}`}>
                    {solution.examples.map((item) => (
                      <li key={item} className="text-body-s">
                        <Check size={16} aria-hidden="true" className="shrink-0 text-menta-forte" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappUrl(solution.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    {...trackProps("solution_interest", "solucoes", `${solution.id}:whatsapp`)}
                  >
                    {solution.cta}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <div className="showcase-visual">
                  <Mockup />
                </div>
              </div>
            );
          })}
        </div>
        <p className="showcase-caption text-body-s text-ink-muted">
          Interfaces ilustrativas. Nomes e números são exemplos.
        </p>
      </div>
    </section>
  );
}
