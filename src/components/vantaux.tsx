"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { savoirFaire } from "@/contenu/savoir-faire";

/** Quatre vantaux coulissants : celui qu'on choisit s'ouvre, les autres se rangent. */
export function Vantaux() {
  const [ouvert, setOuvert] = useState(0);
  return (
    <div className="vantaux">
      {savoirFaire.map((s, i) => (
        <section key={s.id} className="vantail" data-ouvert={i === ouvert}>
          <Image src={s.image} alt={i === ouvert ? s.alt : ""} fill sizes="(max-width: 900px) 92vw, 760px" />
          <h3>
            <button type="button" aria-expanded={i === ouvert} aria-controls={`vantail-${s.id}`} onClick={() => setOuvert(i)}>
              {s.titre}
            </button>
          </h3>
          <div id={`vantail-${s.id}`} className="vantail__texte" hidden={i !== ouvert}>
            <p>{s.resume}</p>
            <Link href={`/savoir-faire#${s.id}`}>Voir le détail</Link>
          </div>
        </section>
      ))}
    </div>
  );
}
