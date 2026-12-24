"use client";

import Image from "next/image";
import { useState } from "react";

/** La vidéo n'est téléchargée qu'à la demande : seule la vignette pèse au chargement. */
export function Video({ nom, titre, format, sizes }: { nom: string; titre: string; format: "portrait" | "paysage"; sizes: string }) {
  const [lancee, setLancee] = useState(false);
  return (
    <figure className={`video video--${format}`}>
      <div className="video__vue">
        {lancee ? (
          <video src={`/videos/${nom}.mp4`} controls autoPlay muted loop playsInline aria-label={titre} ref={(v) => v?.focus()} />
        ) : (
          <button type="button" onClick={() => setLancee(true)} aria-label={`Lire la vidéo : ${titre}`}>
            <Image src={`/media/poster-${nom}.jpg`} alt="" fill sizes={sizes} />
            <span className="video__lire" aria-hidden>
              <svg viewBox="0 0 14 16"><path d="M0 0l14 8-14 8z" /></svg>
            </span>
          </button>
        )}
      </div>
      <figcaption>{titre}</figcaption>
    </figure>
  );
}
