import type { ReactNode } from "react";

type BadgeProps = {
  /** live: projeto em produção (ponto menta pulsando). concept: exemplo ilustrativo. neutral: rótulo simples. */
  tone?: "live" | "concept" | "neutral";
  children: ReactNode;
  className?: string;
};

/** Selo em pílula com o estilo `label`. Diferencia projetos reais de exemplos ilustrativos. */
export function Badge({ tone = "neutral", children, className = "" }: BadgeProps) {
  return (
    <span className={`badge badge-${tone} label ${className}`}>
      {tone === "neutral" ? null : <span className="badge-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
