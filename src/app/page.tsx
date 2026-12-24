import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Appel } from "@/components/appel";
import { Cadre } from "@/components/cadre";
import { Vantaux } from "@/components/vantaux";
import { Video } from "@/components/video";
import { Volet } from "@/components/volet";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const etapes = [
  ["Vous décrivez le projet", "Type d’ouverture, ville, photos si vous en avez. Le formulaire prend deux minutes."],
  ["Nous relevons les cotes", "Les mesures se prennent sur place, une fois les maçonneries prêtes."],
  ["Vous validez le devis", "Dimensions, teinte, vitrage et accessoires y sont détaillés ligne par ligne."],
  ["Nous posons", "Réglage des vantaux, essai des fermetures, puis remise du chantier."],
] as const;

export default function Accueil() {
  return (
    <>
      <section className="hero">
        <div className="hero__texte">
          <h1>
            Ouvrir grand.
            <br />
            Fermer net.
          </h1>
          <p>Baies coulissantes, volets roulants, façades vitrées et garde-corps en aluminium, posés sur vos chantiers au Sénégal.</p>
          <div className="actions">
            <Link href="/devis" className="bouton">Demander un devis</Link>
            <Link href="/realisations" className="lien">Voir les réalisations</Link>
          </div>
        </div>
        <Volet />
      </section>

      <section className="bloc">
        <div className="bloc__tete">
          <h2>Ce que nous posons</h2>
          <p>Quatre familles d’ouvrages, une même ligne de profilés. Choisissez un vantail pour l’ouvrir.</p>
        </div>
        <Vantaux />
      </section>

      <section className="bloc choix">
        <Link href="/realisations/salle-aux-lustres" className="choix__a">
          <Cadre anime>
            <Image src="/media/salon-baies.jpg" alt="Salle de réception avec fenêtres coulissantes et porte vitrée anthracite" width={1170} height={875} sizes="(max-width: 900px) 92vw, 820px" />
          </Cadre>
          <h3>La salle aux lustres</h3>
          <p>Fenêtres coulissantes et porte à double vantail</p>
        </Link>
        <div className="choix__texte">
          <h2>Des chantiers réels, filmés et photographiés sur place</h2>
          <p>Pas d’images de catalogue. Toutes les photos et vidéos de ce site viennent de nos chantiers.</p>
          <Link href="/realisations" className="lien">Toutes les réalisations</Link>
        </div>
        <Link href="/realisations/maison-terracotta" className="choix__b">
          <Image src="/media/terracotta-facade.jpg" alt="Façade terracotta sous une pergola, volet roulant fermé" width={720} height={960} sizes="(max-width: 900px) 92vw, 420px" />
          <h3>La maison terracotta</h3>
          <p>Baie coulissante et volet pleine largeur</p>
        </Link>
        <Link href="/realisations/terrasse-de-nuit" className="choix__c">
          <Image src="/media/terrasse-garde-corps.jpg" alt="Panneaux de verre fumé sur le muret d’une terrasse, de nuit" width={464} height={732} sizes="(max-width: 900px) 92vw, 380px" />
          <h3>La terrasse de nuit</h3>
          <p>Garde-corps en verre fumé</p>
        </Link>
      </section>

      <section className="chantier">
        <div className="chantier__contenu">
          <div className="chantier__tete">
            <h2>Sur le chantier</h2>
            <p>Quelques secondes de pose et d’essais, sans mise en scène. Les vidéos se chargent seulement si vous les lancez.</p>
          </div>
          <Video nom="volet-roulant" titre="Descente du volet, en accéléré" format="portrait" sizes="(max-width: 900px) 46vw, 320px" />
          <Video nom="facade-vitree" titre="Réglage d’une façade vitrée" format="paysage" sizes="(max-width: 900px) 92vw, 560px" />
          <Video nom="garde-corps" titre="Garde-corps en verre fumé" format="portrait" sizes="(max-width: 900px) 46vw, 320px" />
          <Video nom="immeuble" titre="Menuiseries d’un immeuble" format="paysage" sizes="(max-width: 900px) 92vw, 560px" />
        </div>
      </section>

      <section className="bloc etapes">
        <h2>De la première photo à la pose</h2>
        <ol>
          {etapes.map(([titre, texte]) => (
            <li key={titre}>
              <h3>{titre}</h3>
              <p>{texte}</p>
            </li>
          ))}
        </ol>
      </section>

      <Appel />
    </>
  );
}
