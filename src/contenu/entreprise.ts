/**
 * Informations publiques de l'entreprise.
 *
 * `null` = information non fournie. Le site masque alors l'élément concerné
 * (téléphone, WhatsApp, adresse) et les pages légales affichent « à compléter ».
 * Ne rien inventer ici : ne renseigner que des données validées par le client.
 */
type Info = string | null;

export const entreprise = {
  nom: "JAZZIRA ALUMINIUM",
  /** Format international, ex. "+221 7X XXX XX XX" */
  telephone: null as Info,
  /** Chiffres seulement, indicatif compris, ex. "2217XXXXXXXX" */
  whatsapp: null as Info,
  email: null as Info,
  adresse: null as Info,
  formeJuridique: null as Info,
  capital: null as Info,
  ninea: null as Info,
  rccm: null as Info,
  directeurPublication: null as Info,
};

export const prestataire = "FAMADA DIGITAL LAB";
/** Date affichée sur les pages légales : la modifier à chaque révision du texte. */
export const majLegale = "24 décembre 2026";
