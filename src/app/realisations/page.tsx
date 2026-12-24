import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Appel } from "@/components/appel";
import { realisations } from "@/contenu/realisations";

export const metadata: Metadata = {
  title: "Réalisations",
  description: "Maisons, salle de réception, immeuble et façade vitrée : des chantiers aluminium de JAZZIRA ALUMINIUM en photos et vidéos.",
  alternates: { canonical: "/realisations" },
};

export default function Realisations() {
  return (
    <>
      <header className="titre-page">
        <h1>Réalisations</h1>
        <p>Maisons, salle de réception, immeuble, local professionnel. Certains chantiers sont montrés pendant la pose, avant les finitions.</p>
      </header>
      <div className="galerie">
        {realisations.map((r, i) => {
          const photo = r.photos[0]!;
          return (
            <Link key={r.slug} href={`/realisations/${r.slug}`} className={photo.l > photo.h ? "galerie__large" : "galerie__haute"}>
              <div className="galerie__vue">
                <Image src={photo.src} alt={photo.alt} fill preload={i < 2} sizes="(max-width: 900px) 92vw, 720px" />
              </div>
              <h2>{r.titre}</h2>
              <p>{r.travaux.join(", ")}</p>
            </Link>
          );
        })}
      </div>
      <Appel />
    </>
  );
}
