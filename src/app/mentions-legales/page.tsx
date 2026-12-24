import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "@/components/manquant";
import { entreprise as e, majLegale } from "@/contenu/entreprise";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergeur et propriété intellectuelle du site de JAZZIRA ALUMINIUM.",
  alternates: { canonical: "/mentions-legales" },
};

export default function Mentions() {
  return (
    <article className="legal">
      <h1>Mentions légales</h1>
      <p>Dernière mise à jour : {majLegale}</p>

      <h2>Éditeur du site</h2>
      <ul>
        <li>Entreprise : JAZZIRA ALUMINIUM</li>
        <li>Forme juridique : <Info valeur={e.formeJuridique} quoi="forme juridique" /></li>
        <li>Capital social : <Info valeur={e.capital} quoi="capital, si applicable" /></li>
        <li>Siège : <Info valeur={e.adresse} quoi="adresse du siège" /></li>
        <li>NINEA : <Info valeur={e.ninea} quoi="numéro NINEA" /></li>
        <li>RCCM : <Info valeur={e.rccm} quoi="numéro RCCM" /></li>
        <li>Téléphone : <Info valeur={e.telephone} quoi="numéro de téléphone" /></li>
        <li>E-mail : <Info valeur={e.email} quoi="adresse e-mail" /></li>
        <li>Responsable de la publication : <Info valeur={e.directeurPublication} quoi="nom du responsable" /></li>
      </ul>

      <h2>Hébergement</h2>
      <p>Vercel Inc., États-Unis. Site : vercel.com</p>

      <h2>Conception et réalisation</h2>
      <p>Site web conçu et réalisé par FAMADA DIGITAL LAB.<br />© 2026 FAMADA DIGITAL LAB. Tous droits réservés.</p>

      <h2>Propriété intellectuelle</h2>
      <p>Le nom et le logo JAZZIRA ALUMINIUM appartiennent à l’entreprise. Le copyright de FAMADA DIGITAL LAB porte sur la création du site et ne s’étend ni à cette marque, ni aux photos et vidéos de chantier, qui restent la propriété de JAZZIRA ALUMINIUM ou de leurs auteurs.</p>
      <p>La reproduction des contenus du site nécessite l’accord préalable de leur titulaire.</p>

      <h2>Données personnelles</h2>
      <p>Le traitement de vos données est décrit dans la <Link href="/politique-de-confidentialite">politique de confidentialité</Link>.</p>
    </article>
  );
}
