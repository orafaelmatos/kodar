"use client";

import { useEffect } from "react";
import { track, type TrackEvent } from "@/lib/analytics";

/**
 * Escuta cliques na página (sem interface) e registra os eventos marcados com `data-track`.
 * Links para o WhatsApp geram `whatsapp_click` automaticamente, com a seção de origem.
 */
export function AnalyticsDirector() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = (event.target as Element | null)?.closest<HTMLElement>("a, button");
      if (!target) return;
      const marked = target.closest<HTMLElement>("[data-track]");
      const location = marked?.dataset.trackLocation || target.closest("section[id]")?.id || undefined;
      const label = marked?.dataset.trackLabel;
      if (marked?.dataset.track) track(marked.dataset.track as TrackEvent, { location, label });
      if (target instanceof HTMLAnchorElement && target.href.startsWith("https://wa.me/"))
        track("whatsapp_click", { location: location ?? "page", label });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
