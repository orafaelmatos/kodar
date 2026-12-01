import type { ReactNode } from "react";
import { SplitWords, type Part } from "@/components/ui/SplitWords";

type SectionHeaderProps = {
  /** Rótulo curto acima do título (sem numeração). */
  eyebrow: string;
  /** id do <h2>, usado em `aria-labelledby` da seção. */
  titleId: string;
  title: readonly Part[];
  lead?: ReactNode;
  align?: "center" | "start";
  className?: string;
};

/**
 * Cabeçalho padrão das seções: eyebrow, título com entrada palavra a palavra e texto
 * de apoio. Mantém a mesma hierarquia (h2 + estilo display-l) em toda a página.
 */
export function SectionHeader({
  eyebrow,
  titleId,
  title,
  lead,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={`section-header ${align === "center" ? "section-header-center" : ""} ${className}`}>
      <p className="section-eyebrow label" data-reveal>
        {eyebrow}
      </p>
      <h2 id={titleId} className="reveal-words font-display text-display-l" data-reveal>
        <SplitWords parts={title} />
      </h2>
      {lead ? (
        <p className="section-lead text-body-l text-ink-muted" data-reveal>
          {lead}
        </p>
      ) : null}
    </header>
  );
}
