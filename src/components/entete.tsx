"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./logo";

const liens = [
  ["/savoir-faire", "Savoir-faire"],
  ["/realisations", "Réalisations"],
] as const;

export function Entete() {
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ouvert) return;
    const fermer = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOuvert(false);
      bouton.current?.focus();
    };
    addEventListener("keydown", fermer);
    return () => removeEventListener("keydown", fermer);
  }, [ouvert]);

  return (
    <header className="entete">
      <div className="entete__barre">
        <Link href="/" className="entete__logo" aria-label="JAZZIRA ALUMINIUM, accueil" onClick={() => setOuvert(false)}>
          <Logo />
        </Link>
        <button ref={bouton} type="button" className="entete__menu" aria-expanded={ouvert} aria-controls="navigation" onClick={() => setOuvert(!ouvert)}>
          {ouvert ? "Fermer" : "Menu"}
        </button>
        <nav id="navigation" aria-label="Navigation principale" data-ouvert={ouvert}>
          {liens.map(([href, nom]) => (
            <Link key={href} href={href} aria-current={chemin.startsWith(href) ? "page" : undefined} onClick={() => setOuvert(false)}>
              {nom}
            </Link>
          ))}
          <Link href="/devis" className="bouton" aria-current={chemin === "/devis" ? "page" : undefined} onClick={() => setOuvert(false)}>
            Demander un devis
          </Link>
        </nav>
      </div>
    </header>
  );
}
