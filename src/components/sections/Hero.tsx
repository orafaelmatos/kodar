import type { CSSProperties } from "react";
import { HeroScene } from "@/components/three/HeroScene";
import { Button } from "@/components/ui/Button";
import { SplitWords } from "@/components/ui/SplitWords";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, whatsappUrl } from "@/config/site";
import { trackProps } from "@/lib/analytics";

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <HeroScene />
      <div className="hero-art" aria-hidden="true" />
      <div className="container-page hero-copy">
        <p className="hero-eyebrow label" data-in style={{ "--j": -1 } as CSSProperties}>
          {site.category}
        </p>
        <h1 id="hero-title" className="hero-title font-display">
          <SplitWords
            parts={[
              "Software sob medida",
              { text: "para o seu negócio", breakBefore: true },
              { text: "ir além.", className: "text-menta-forte" },
            ]}
          />
        </h1>
        <p className="hero-sub text-body-l" data-in style={{ "--j": 0 } as CSSProperties}>
          A gente desenvolve sistemas, aplicativos e soluções digitais que melhoram processos, potencializam
          vendas e tiram ideias do papel.
        </p>
        <div className="hero-ctas" data-in style={{ "--j": 1 } as CSSProperties}>
          <Button
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            icon={<WhatsAppIcon width={18} height={18} />}
            {...trackProps("cta_click", "hero")}
          >
            {site.cta.primary}
          </Button>
          <Button href="#solucoes" variant="secondary" icon={false}>
            {site.cta.secondary}
          </Button>
        </div>
        <p className="hero-note text-body-s" data-in style={{ "--j": 2 } as CSSProperties}>
          Da primeira ideia à evolução do seu negócio.
        </p>
      </div>
    </section>
  );
}
