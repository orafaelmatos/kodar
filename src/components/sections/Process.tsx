import type { CSSProperties } from "react";
import { Check, ClipboardList, CodeXml, LifeBuoy, MessagesSquare, Rocket } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { steps, type Step } from "@/content/approach";

const icons: Record<Step["icon"], typeof Rocket> = {
  entendimento: MessagesSquare,
  planejamento: ClipboardList,
  desenvolvimento: CodeXml,
  implantacao: Rocket,
  acompanhamento: LifeBuoy,
};

/**
 * Como funciona (#como-funciona): cinco etapas com a mesma estrutura (ícone, título, texto e
 * "você recebe"). No desktop as colunas usam subgrid, então títulos, textos e entregas ficam
 * alinhados entre si; a ordem aparece pela linha que liga os ícones, sem numeração.
 */
export function Process() {
  return (
    <section id="como-funciona" className="section" aria-labelledby="process-title">
      <div className="container-page">
        <SectionHeader
          eyebrow="Como funciona"
          titleId="process-title"
          title={[
            "Da primeira conversa",
            { text: "ao software funcionando.", className: "text-ink-muted", breakBefore: true },
          ]}
          lead="Você não precisa chegar com tudo definido. A gente organiza as ideias com você e transforma tudo em um plano claro antes de começar."
        />

        <ol className="steps" data-reveal>
          {steps.map((step, index) => {
            const Icon = icons[step.icon];
            return (
              <li key={step.title} className="step" style={{ "--n": index } as CSSProperties}>
                <div className="step-head" aria-hidden="true">
                  <span className="step-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="step-line" />
                </div>
                <h3 className="font-display text-title">{step.title}</h3>
                <p className="text-body-s text-ink-muted">{step.text}</p>
                <p className="step-result">
                  <span className="text-body-s text-ink-muted">Você recebe</span>
                  <span className="step-result-value text-body-s">
                    <Check size={16} aria-hidden="true" />
                    {step.deliverable}
                  </span>
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
