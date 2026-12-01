import { ArrowUpRight, Plus } from "lucide-react";
import { whatsappUrl } from "@/config/site";
import { faq } from "@/content/faq";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Faq() {
  return (
    <section id="duvidas" className="section" aria-labelledby="faq-title">
      <div className="container-page faq-layout">
        <div>
          <SectionHeader
            eyebrow="Dúvidas"
            titleId="faq-title"
            align="start"
            title={["Perguntas que", { text: "costumam aparecer.", className: "text-ink-muted" }]}
            lead="Ficou com outra dúvida? Manda pra gente. Quem responde é quem constrói."
          />
          <a
            href={whatsappUrl("Olá, Kodar! Tenho uma dúvida sobre um projeto.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Perguntar no WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="faq-list" data-reveal>
          {faq.map((item) => (
            <details key={item.question} name="faq" className="faq-item group">
              <summary>
                <span className="font-display text-title">{item.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  <Plus size={18} />
                </span>
              </summary>
              <p className="text-body text-ink-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
