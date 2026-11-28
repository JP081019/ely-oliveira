"use client";

import { useEffect, useState } from "react";
import { SiteIcon } from "@/components/ui/SiteIcon";

type PlayerState = "idle" | "loading" | "loaded" | "unavailable";

export function InstagramReel({ title, description, url }: { title: string; description: string; url: string }) {
  const [state, setState] = useState<PlayerState>("idle");
  const active = state === "loading" || state === "loaded";

  useEffect(() => {
    if (state !== "loading") return;
    const timeout = window.setTimeout(() => setState(previous => previous === "loading" ? "unavailable" : previous), 12000);
    return () => window.clearTimeout(timeout);
  }, [state]);

  return (
    <div className="reel-block">
      <h3>{title}</h3>
      <p className="reel-description">{description}</p>
      <p id="ely-reel-disclosure">Carregar o vídeo conecta seu navegador ao Instagram, que pode usar cookies próprios.</p>
      <div className="reel-actions">
        <button
          type="button"
          className="contact-button contact-button-light"
          aria-describedby="ely-reel-disclosure"
          aria-controls="ely-reel-player"
          aria-expanded={active}
          onClick={() => setState(active ? "idle" : "loading")}
        >
          <SiteIcon name="camera-video" size={18} />
          <span>{active ? "Fechar vídeo" : state === "unavailable" ? "Tentar carregar o vídeo" : "Carregar vídeo do Instagram"}</span>
        </button>
        <a className="text-link" href={url} target="_blank" rel="noopener noreferrer" data-track="social_link_click" data-location="sobre-video">
          Abrir no Instagram <SiteIcon name="arrow-up-right" size={14} />
          <span className="sr-only"> (outra aba)</span>
        </a>
      </div>
      <div className="reel-player" id="ely-reel-player" data-state={state}>
        {active ? (
          <iframe
            title="Reel de Ely Oliveira no Instagram"
            src={`${url}embed/`}
            referrerPolicy="no-referrer"
            allow="autoplay 'none'; fullscreen"
            onLoad={() => setState(previous => previous === "loading" ? "loaded" : previous)}
            onError={() => setState("unavailable")}
          />
        ) : <SiteIcon name="camera-video" size={38} />}
        <p className={state === "unavailable" ? "reel-error" : "sr-only"} role="status">
          {state === "loading" ? "Carregando o vídeo do Instagram." : null}
          {state === "unavailable" ? "Não foi possível carregar o player. Tente novamente ou abra o vídeo no Instagram." : null}
        </p>
      </div>
    </div>
  );
}
