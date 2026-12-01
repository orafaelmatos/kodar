/**
 * Dados centrais do site. Textos de marca vêm de brand/posicionamento.md e brand/tom-de-voz.md.
 * Itens marcados com TODO precisam ser confirmados antes de aparecer na página.
 */
export const site = {
  name: "Kodar",
  slogan: "Tecnologia com gente por trás.",
  positioning: "Software sob medida para negócios que querem evoluir.",
  category: "Desenvolvimento sob medida",
  altSlogans: ["Codar é com a gente.", "Tecnologia a serviço do negócio."],

  /** Título e descrição usados no <head>, no Open Graph e nos dados estruturados. */
  seo: {
    title: "Kodar | Desenvolvimento de Software e Sistemas Sob Medida",
    description:
      "A Kodar desenvolve sistemas, aplicativos e soluções digitais sob medida para empresas que querem melhorar processos, potencializar vendas e transformar ideias em realidade. Atendimento em todo o Brasil.",
  },
  /** Resumo curto (rodapé). */
  summary:
    "Software house de desenvolvimento sob medida: sistemas, aplicativos, automações e soluções digitais para empresas.",

  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kodarsoft.com",
  locale: "pt_BR",
  founder: "Rafael Soares Matos",

  /** Base comercial e abrangência (brand/posicionamento.md › Geografia). */
  location: {
    city: "Piracicaba",
    state: "SP",
    base: "Piracicaba (SP) e região",
    coverage: "Atendimento em todo o Brasil",
  },

  /** Âncoras das seções da home, na ordem do menu. */
  nav: [
    { href: "#solucoes", label: "Soluções" },
    { href: "#projetos", label: "Projetos" },
    { href: "#como-funciona", label: "Como funciona" },
    { href: "#sobre", label: "Sobre" },
    { href: "#duvidas", label: "Dúvidas" },
  ],

  /** Texto único do CTA principal em toda a página. */
  cta: {
    primary: "Conversar sobre meu projeto",
    secondary: "Conhecer as soluções",
  },

  contact: {
    whatsapp: "5519995828704",
    whatsappDisplay: "(19) 99582-8704",
    whatsappMessage: "Olá, Kodar! Gostaria de conversar sobre um projeto para o meu negócio.",
    // TODO: confirmar quando o domínio e o e-mail estiverem ativos. Não aparece na página.
    email: "contato@kodarsoft.com",
    // TODO: confirmar o @ disponível. Não aparece na página.
    instagram: "kodarsoft",
  },
} as const;

export function whatsappUrl(message: string = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
