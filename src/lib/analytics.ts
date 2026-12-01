/**
 * Eventos de conversão sem dependência externa.
 *
 * Cada evento vai para `window.dataLayer` (se alguma ferramenta, como Google Tag Manager ou
 * Plausible, for instalada no futuro, ela já encontra os dados) e é disparado como o evento
 * `kodar:track` no `window`. Nada é enviado para fora enquanto nenhuma ferramenta for configurada.
 *
 * Eventos (docs/ARQUITETURA.md › Analytics):
 *   cta_click            clique no CTA principal ("Conversar sobre meu projeto")
 *   whatsapp_click       qualquer link para o WhatsApp (automático)
 *   solution_interest    escolha de um pilar de soluções ou de uma necessidade
 *   project_interaction  interação com um projeto
 *
 * Marque elementos com `data-track="<evento>"`, `data-track-location="<seção>"` e,
 * opcionalmente, `data-track-label="<detalhe>"`. Use `trackProps()` para gerar os atributos.
 */
export type TrackEvent = "cta_click" | "whatsapp_click" | "solution_interest" | "project_interaction";

export type TrackParams = {
  location?: string;
  label?: string;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Origem da visita (UTM e site de referência), quando o navegador informa. */
function origin() {
  const params = new URLSearchParams(window.location.search);
  const data: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = params.get(key);
    if (value) data[key] = value;
  }
  try {
    if (document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (host !== window.location.hostname) data.referrer = host;
    }
  } catch {
    /* referrer inválido: ignora */
  }
  return data;
}

export function track(event: TrackEvent, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  const payload = { event, ...params, ...origin() };
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
  window.dispatchEvent(new CustomEvent("kodar:track", { detail: payload }));
}

/** Atributos `data-track-*` para marcar um elemento clicável. */
export function trackProps(event: TrackEvent, location: string, label?: string) {
  return {
    "data-track": event,
    "data-track-location": location,
    ...(label ? { "data-track-label": label } : {}),
  };
}
