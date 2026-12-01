import type { CSSProperties, ReactNode } from "react";
import { Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { differentials } from "@/content/approach";

/* Visuais (decorativos) dos dois diferenciais principais, que vêm primeiro em `differentials`. */
const discovery = ["Objetivos do negócio", "Como a operação funciona hoje", "Quem vai usar no dia a dia"];
const track = ["Ideia", "Planejamento", "Desenvolvimento", "Produção"];

const visuals: ReactNode[] = [
  <div key="discovery" className="diff-discovery">
    {discovery.map((item, index) => (
      <span key={item} style={{ "--d": index } as CSSProperties}>
        <Check size={14} />
        {item}
      </span>
    ))}
    <b className="font-mono">→ solução definida</b>
  </div>,
  <div key="track" className="diff-track">
    {track.map((item, index) => (
      <span key={item} style={{ "--d": index } as CSSProperties}>
        {item}
      </span>
    ))}
  </div>,
];

export function Differentials() {
  return (
    <section id="diferenciais" className="section" aria-labelledby="differentials-title">
      <div className="container-page">
        <SectionHeader
          eyebrow="Diferenciais"
          titleId="differentials-title"
          title={[
            "Mais do que desenvolver.",
            { text: "Entender, construir e evoluir.", className: "text-ink-muted" },
          ]}
          lead="A gente recomenda o que faz sentido para o seu momento. Às vezes é um sistema completo; às vezes, uma solução mais simples resolve. E a gente fala isso com clareza."
        />
        <ul className="diff-grid">
          {differentials.map((item, index) => {
            const visual = item.primary ? visuals[index] : null;
            return (
              <li
                key={item.title}
                className={`diff ${item.primary ? "diff-primary" : ""}`}
                data-reveal
                style={{ transitionDelay: `${(index % 3) * 80}ms` }}
              >
                <h3 className={`font-display ${item.primary ? "text-heading" : "text-title"}`}>
                  {item.title}
                </h3>
                <p className="text-body-s text-ink-muted">{item.text}</p>
                {visual ? (
                  <div className="diff-visual" aria-hidden="true">
                    {visual}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
