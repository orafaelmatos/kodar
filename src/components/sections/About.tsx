import { MapPin } from "lucide-react";
import { Chevrons } from "@/components/brand/Chevrons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/config/site";
import { about } from "@/content/approach";

/** Sobre (#sobre): a Kodar como marca independente, com a assinatura institucional no título. */
export function About() {
  return (
    <section id="sobre" className="section" aria-labelledby="about-title">
      <div className="container-page">
        <div className="about-panel" data-reveal>
          <Chevrons count={4} className="about-chevrons" />
          <div className="about-copy">
            <SectionHeader
              eyebrow="Sobre a Kodar"
              titleId="about-title"
              align="start"
              title={["Tecnologia com", { text: "gente por trás.", className: "text-menta-forte" }]}
            />
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-body-l text-ink-muted">
                {paragraph}
              </p>
            ))}
            <p className="about-place text-body-s">
              <MapPin size={18} aria-hidden="true" className="text-menta-forte" />
              <span>
                <b>Base em {site.location.base}.</b> {site.location.coverage}, com reuniões por vídeo e
                conversa pelo WhatsApp.
              </span>
            </p>
          </div>
          <ol className="about-principles">
            {about.principles.map((principle) => (
              <li key={principle.title}>
                <b className="font-display text-heading">{principle.title}</b>
                <span className="text-body-s text-ink-muted">{principle.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
