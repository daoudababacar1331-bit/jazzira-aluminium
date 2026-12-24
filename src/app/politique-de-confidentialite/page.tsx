import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "@/components/manquant";
import { entreprise as e, majLegale } from "@/contenu/entreprise";
import { configEnvoi, configRedis } from "@/lib/env";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Données collectées par le site de JAZZIRA ALUMINIUM, usages, conservation et droits des visiteurs.",
  alternates: { canonical: "/politique-de-confidentialite" },
};

export default function Confidentialite() {
  // Le texte suit les services réellement branchés sur ce déploiement.
  const envoiActif = configEnvoi() !== null;
  const redisActif = envoiActif && configRedis() !== null;
  return (
    <article className="legal">
      <h1>Politique de confidentialité</h1>
      <p>Dernière mise à jour : {majLegale}</p>

      <h2>Qui est responsable de vos données</h2>
      <p>JAZZIRA ALUMINIUM est responsable des données que vous communiquez sur ce site pour une demande de contact ou de devis.</p>
      <ul>
        <li>Adresse : <Info valeur={e.adresse} quoi="adresse de l’entreprise" /></li>
        <li>Téléphone : <Info valeur={e.telephone} quoi="numéro de téléphone" /></li>
        <li>E-mail : <Info valeur={e.email} quoi="adresse e-mail de contact" /></li>
      </ul>

      <h2>Quelles données sont collectées</h2>
      {!envoiActif && <p>Le formulaire de devis n’est pas encore activé sur cette version du site : aucune demande n’est transmise pour le moment. Une fois activé, il recueillera les données suivantes.</p>}
      <p>Uniquement ce que vous saisissez dans le formulaire de devis :</p>
      <ul>
        <li>votre nom et votre prénom ;</li>
        <li>votre numéro de téléphone ;</li>
        <li>votre adresse e-mail, si vous choisissez de l’indiquer ;</li>
        <li>la ville ou la région du chantier ;</li>
        <li>la nature du projet et le contenu de votre message ;</li>
        <li>les photos que vous joignez, le cas échéant. Votre navigateur les réduit avant l’envoi, ce qui retire les informations de localisation qu’elles pouvaient contenir.</li>
      </ul>
      <p>Pour bloquer les envois abusifs, le serveur calcule aussi une empreinte chiffrée de votre adresse IP au moment de l’envoi. Elle ne permet pas de relire l’adresse et n’est utilisée que pendant une heure. L’hébergeur traite par ailleurs des journaux techniques (adresse IP, page demandée, heure) nécessaires au fonctionnement et à la sécurité du site.</p>

      <h2>Pourquoi elles sont utilisées</h2>
      <ul>
        <li>répondre à votre demande de renseignements ;</li>
        <li>préparer votre devis et vous recontacter à ce sujet ;</li>
        <li>assurer le suivi du projet si vous nous le confiez ;</li>
        <li>protéger le formulaire contre les abus.</li>
      </ul>
      <p>Elles ne servent pas à la publicité et ne sont ni vendues ni louées. Aucun outil de mesure d’audience n’est installé.</p>

      <h2>Combien de temps elles sont conservées</h2>
      <p>Le site ne possède pas de base de données : votre demande est transmise par e-mail, et rien n’est enregistré sur le site lui-même.</p>
      <ul>
        <li>Demande sans suite : le message est conservé le temps des échanges sur le devis, puis supprimé lorsque le projet est abandonné ou que vous le demandez.</li>
        <li>Projet réalisé : les informations nécessaires au contrat, aux garanties et à la comptabilité sont conservées pendant la durée exigée par les obligations légales applicables.</li>
      </ul>
      <p><mark className="manquant">À valider : durée précise retenue par l’entreprise pour les demandes sans suite</mark></p>

      <h2>Qui peut y accéder</h2>
      <p>Les personnes de JAZZIRA ALUMINIUM chargées de votre demande, et les prestataires techniques nécessaires au fonctionnement du site, dans la limite de leur mission :</p>
      <ul>
        <li>Vercel Inc. (États-Unis) : hébergement du site et exécution du formulaire ;</li>
        {envoiActif && <li>Resend (États-Unis) : acheminement par e-mail des demandes et des photos jointes ;</li>}
        {redisActif && <li>Upstash : comptage temporaire des envois, à partir de l’empreinte décrite plus haut ;</li>}
        <li>FAMADA DIGITAL LAB : conception et développement du site.</li>
      </ul>
      <p>Certains de ces prestataires traitent des données hors du Sénégal.</p>

      <h2>Cookies et traceurs</h2>
      <p>Ce site ne dépose aucun cookie publicitaire ou de mesure d’audience. C’est pourquoi aucun bandeau de consentement ne s’affiche. Si un outil de ce type était ajouté, votre accord vous serait demandé avant son activation.</p>

      <h2>Vos droits</h2>
      <p>Dans les conditions prévues par la loi, vous pouvez demander à accéder à vos données, les faire rectifier, vous opposer à leur utilisation ou en obtenir la suppression.</p>
      <p>Pour exercer ces droits, écrivez à <Info valeur={e.email ?? e.adresse} quoi="contact pour l’exercice des droits" />. Une preuve d’identité peut être demandée en cas de doute raisonnable.</p>

      <h2>Cadre juridique</h2>
      <p>Cette politique tient compte de la loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel. Vous pouvez saisir la Commission de Protection des Données Personnelles (CDP) si vous estimez que vos droits ne sont pas respectés.</p>
      <p><mark className="manquant">À vérifier avant la mise en production : formalités applicables auprès de la CDP. Aucune déclaration ni autorisation n’est revendiquée à ce jour.</mark></p>

      <p>Voir aussi les <Link href="/mentions-legales">mentions légales</Link>.</p>
    </article>
  );
}
