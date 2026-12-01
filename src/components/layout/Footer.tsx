import { ArrowUp, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { site, whatsappUrl } from "@/config/site";
import { solutions } from "@/content/solutions";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-page">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo variant="symbol" className="size-14" />
            <p className="font-display text-title">{site.slogan}</p>
            <p className="text-body-s text-ink-muted">{site.summary}</p>
          </div>
          <nav aria-label="Navegação do rodapé" className="footer-col">
            <p className="label text-ink-muted">Navegação</p>
            {site.nav.map((item) => (
              <a key={item.href} href={item.href} className="footer-link text-body-s">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="footer-col">
            <p className="label text-ink-muted">Soluções</p>
            {solutions.map((solution) => (
              <a key={solution.id} href={`#solucao-${solution.id}`} className="footer-link text-body-s">
                {solution.title}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <p className="label text-ink-muted">Contato</p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-title hover:text-menta-forte"
            >
              {site.contact.whatsappDisplay}
            </a>
            <p className="footer-place text-body-s text-ink-muted">
              <MapPin size={16} aria-hidden="true" />
              <span>
                {site.location.base}
                <br />
                {site.location.coverage}
              </span>
            </p>
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          <Logo variant="wordmark" tone="negative" className="w-full" title="" />
        </div>
        <div className="footer-bottom text-body-s text-ink-muted">
          <p>
            © {new Date().getFullYear()} {site.name}. Software house · desenvolvimento sob medida.
          </p>
          <a href="#inicio" className="inline-flex items-center gap-2 hover:text-ink">
            Voltar ao início <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
