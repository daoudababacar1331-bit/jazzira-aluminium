import type { Metadata } from "next";
import Image from "next/image";
import { Appel } from "@/components/appel";
import { savoirFaire } from "@/contenu/savoir-faire";

export const metadata: Metadata = {
  title: "Savoir-faire",
  description: "Baies et fenêtres coulissantes, volets roulants, façades vitrées et garde-corps en verre : ce que pose JAZZIRA ALUMINIUM.",
  alternates: { canonical: "/savoir-faire" },
};

export default function SavoirFaire() {
  return (
    <>
      <header className="titre-page">
        <h1>Quatre façons d’ouvrir un mur</h1>
        <p>Chaque ouverture a sa réponse : laisser passer, fermer, éclairer ou protéger. Voici comment nous équipons chacune.</p>
      </header>
      <div className="fiches">
        {savoirFaire.map((s) => (
          <section key={s.id} id={s.id} className="fiche">
            <div className="fiche__image">
              <Image src={s.image} alt={s.alt} fill sizes="(max-width: 900px) 92vw, 560px" />
            </div>
            <div className="fiche__texte">
              <h2>{s.titre}</h2>
              {s.details.map((d) => <p key={d}>{d}</p>)}
              <h3>Convient pour</h3>
              <ul>{s.convient.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </section>
        ))}
      </div>
      <Appel />
    </>
  );
}
