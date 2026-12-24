import type { Metadata } from "next";
import { entreprise } from "@/contenu/entreprise";
import { creerJeton } from "@/lib/devis/jeton";
import { configEnvoi } from "@/lib/env";
import { Formulaire } from "@/components/formulaire";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Décrivez votre projet de menuiserie aluminium et joignez des photos pour recevoir un devis de JAZZIRA ALUMINIUM.",
  alternates: { canonical: "/devis" },
};

export default function PageDevis() {
  const config = configEnvoi();
  const { telephone, whatsapp } = entreprise;
  return (
    <div className="devis">
      <header>
        <h1>Parlons de votre ouverture</h1>
        <p>Plus la description est précise, plus le devis le sera. Trois informations aident beaucoup :</p>
        <ul>
          <li>la largeur et la hauteur approximatives,</li>
          <li>l’état du chantier : gros œuvre, finitions ou rénovation,</li>
          <li>une photo de l’ouverture, prise de face.</li>
        </ul>
        {(telephone || whatsapp) && (
          <p>
            Vous préférez parler à quelqu’un ?{" "}
            {telephone && <a href={`tel:${telephone.replace(/[^\d+]/g, "")}`}>{telephone}</a>}
            {telephone && whatsapp && " ou "}
            {whatsapp && <a href={`https://wa.me/${whatsapp}`} rel="noopener noreferrer" target="_blank">WhatsApp</a>}
          </p>
        )}
      </header>
      <Formulaire jeton={config ? creerJeton(config.secret) : null} />
    </div>
  );
}
