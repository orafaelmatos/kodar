import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { partnership } from "@/content/approach";

/**
 * Parceria tecnológica (#parceria): a continuidade depois da entrega. Sustenta o modelo recorrente
 * sem prometer o que não foi contratado (docs/MODELO-COMERCIAL.md).
 */
export function Partnership() {
  const versions = [...partnership.changelog].reverse();
  return (
    <section id="parceria" className="section" aria-labelledby="partnership-title">
      <div className="container-page partner-layout">
        <div>
          <SectionHeader
            eyebrow="Parceria"
            titleId="partnership-title"
            align="start"
            title={[
              "Seu negócio evolui.",
              { text: "Seu software também pode.", className: "text-menta-forte", breakBefore: true },
            ]}
            lead="Desenvolver e implantar é só parte do trabalho. Depois da entrega, a Kodar pode continuar responsável pela infraestrutura, pelo suporte, pela manutenção e pela evolução da solução."
          />
          <ul className="partner-benefits">
            {partnership.benefits.map((benefit, index) => (
              <li key={benefit.title} data-reveal style={{ transitionDelay: `${index * 60}ms` }}>
                <span className="partner-check" aria-hidden="true">
                  <Check size={14} />
                </span>
                <span>
                  <b className="font-display">{benefit.title}</b>
                  <span className="text-body-s text-ink-muted">{benefit.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="partner-note text-body-s text-ink-muted" data-reveal>
            {partnership.note}
          </p>
        </div>

        <figure className="changelog" data-reveal>
          <div className="changelog-head">
            <span className="font-display">Histórico de versões</span>
            <Badge tone="live">Em funcionamento</Badge>
          </div>
          <ol className="changelog-list">
            {versions.map((entry, index) => (
              <li key={entry.version} style={{ "--v": index } as CSSProperties}>
                <span className="changelog-version font-mono">{entry.version}</span>
                <span className="changelog-title">{entry.title}</span>
                <span className="changelog-tag label">{entry.tag}</span>
              </li>
            ))}
          </ol>
          <div className="changelog-status" aria-hidden="true">
            {["Servidor", "Atualizações", "Suporte"].map((item) => (
              <span key={item} className="text-body-s">
                <i />
                {item}
              </span>
            ))}
          </div>
          <figcaption className="text-body-s text-ink-muted">
            Exemplo ilustrativo de como um software evolui com o acompanhamento.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
