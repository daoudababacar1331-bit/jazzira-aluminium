"use client";

import Image from "next/image";
import { useState } from "react";
import { Cadre } from "./cadre";

export function Volet() {
  // null : ouverture automatique au chargement, tant que le visiteur n'a rien touché
  const [etat, setEtat] = useState<"ouvert" | "ferme" | null>(null);
  return (
    <Cadre className="volet">
      <div className="volet__photo">
        <Image
          src="/media/terracotta-volet.jpg"
          alt="Baie coulissante et volet roulant gris anthracite posés sur une maison aux murs terracotta"
          fill
          preload
          fetchPriority="high"
          quality={85}
          sizes="(max-width: 900px) 90vw, 560px"
        />
        <div className="volet__baie" data-etat={etat ?? "arrivee"}>
          {/* Tablier composé avec les lames de la photo, d'où l'image décorative hors next/image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="volet__tablier" src="/media/volet-tablier.webp" alt="" width={1360} height={1324} />
        </div>
        <div className="volet__commande" role="group" aria-label="Manœuvrer le volet">
          <button type="button" aria-pressed={etat !== "ferme"} onClick={() => setEtat("ouvert")}>
            <svg viewBox="0 0 12 8" aria-hidden><path d="M6 0l6 8H0z" /></svg>
            Lever
          </button>
          <button type="button" aria-pressed={etat === "ferme"} onClick={() => setEtat("ferme")}>
            <svg viewBox="0 0 12 8" aria-hidden><path d="M6 8L0 0h12z" /></svg>
            Baisser
          </button>
        </div>
      </div>
    </Cadre>
  );
}
