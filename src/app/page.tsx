import { AnalyticsDirector } from "@/components/layout/AnalyticsDirector";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Differentials } from "@/components/sections/Differentials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Needs } from "@/components/sections/Needs";
import { Partnership } from "@/components/sections/Partnership";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Solutions } from "@/components/sections/Solutions";
import { site } from "@/config/site";
import { faq } from "@/content/faq";
import { solutions } from "@/content/solutions";

/**
 * Dados estruturados: só informações verificáveis (nada de avaliações, preços ou números).
 * ProfessionalService descreve a empresa; FAQPage espelha as dúvidas da página.
 */
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#kodar`,
    name: site.name,
    description: site.seo.description,
    slogan: site.slogan,
    url: site.url,
    logo: `${site.url}/brand/logos/kodar-horizontal.svg`,
    image: `${site.url}/opengraph-image.png`,
    telephone: `+${site.contact.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.state,
      addressCountry: "BR",
    },
    areaServed: { "@type": "Country", name: "Brasil" },
    knowsAbout: [
      "Desenvolvimento de software sob medida",
      "Sistemas de gestão",
      "Desenvolvimento de aplicativos",
      "Automação de processos",
      "Integração de sistemas",
      "Inteligência artificial aplicada a negócios",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Soluções",
      itemListElement: solutions.map((solution) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: solution.title, description: solution.text },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${site.contact.whatsapp}`,
      contactType: "sales",
      availableLanguage: "Portuguese",
      areaServed: "BR",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only fixed top-4 left-4 z-[60] rounded-md bg-menta px-6 py-4 font-semibold text-on-brand focus:not-sr-only"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Needs />
        <Solutions />
        <Projects />
        <Differentials />
        <Process />
        <Partnership />
        <About />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <AnalyticsDirector />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
