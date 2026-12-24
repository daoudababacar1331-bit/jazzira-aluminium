import Link from "next/link";
import { entreprise } from "@/contenu/entreprise";
import { Logo } from "./logo";

export function Pied() {
  const { telephone, email, whatsapp, adresse } = entreprise;
  return (
    <footer className="pied">
      <div className="pied__haut">
        <div className="pied__marque">
          <Logo fond="sombre" />
          <p>Baies, volets, façades vitrées et garde-corps en aluminium au Sénégal.</p>
        </div>
        <nav aria-label="Plan du site">
          <Link href="/savoir-faire">Savoir-faire</Link>
          <Link href="/realisations">Réalisations</Link>
          <Link href="/devis">Demander un devis</Link>
        </nav>
        <nav aria-label="Informations légales">
          <Link href="/politique-de-confidentialite">Politique de confidentialité</Link>
          <Link href="/mentions-legales">Mentions légales</Link>
        </nav>
        {(telephone || whatsapp || email || adresse) && (
          <address>
            {telephone && <a href={`tel:${telephone.replace(/[^\d+]/g, "")}`}>{telephone}</a>}
            {whatsapp && <a href={`https://wa.me/${whatsapp}`} rel="noopener noreferrer" target="_blank">Écrire sur WhatsApp</a>}
            {email && <a href={`mailto:${email}`}>{email}</a>}
            {adresse && <span>{adresse}</span>}
          </address>
        )}
      </div>
      <div className="pied__bas">
        <p>© 2026 JAZZIRA ALUMINIUM. Tous droits réservés.</p>
        <p className="pied__credit">
          Site web conçu et réalisé par FAMADA DIGITAL LAB.
          <br />
          © 2026 FAMADA DIGITAL LAB. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
