/** Règles du formulaire, partagées par le navigateur et le serveur. Le serveur fait foi. */
export const natures = [
  "Baies et fenêtres coulissantes",
  "Volets roulants",
  "Portes et façades vitrées",
  "Garde-corps en verre",
  "Autre projet aluminium",
] as const;

export const limites = { nom: 80, telephone: 24, email: 254, ville: 80, message: 2000 } as const;
export const messageMin = 10;
export const maxPhotos = 3;
/** Vercel refuse les corps de requête au-delà de 4,5 Mo. */
export const maxOctetsPhotos = 4_000_000;

export type Champ = "nom" | "telephone" | "email" | "ville" | "nature" | "message" | "photos";
export type Erreurs = Partial<Record<Champ, string>>;
export type Devis = { nom: string; telephone: string; email: string; ville: string; nature: string; message: string };

const ligne = (v: unknown) =>
  typeof v === "string" ? v.normalize("NFC").replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\s]+/gu, " ").trim() : "";
const texte = (v: unknown) =>
  typeof v === "string"
    ? v.normalize("NFC").replace(/\r\n?/g, "\n").replace(/[^\P{C}\n\t]/gu, "").trim()
    : "";

export function normaliserTelephone(brut: string): string | null {
  if (!/^\+?[\d\s().-]+$/.test(brut)) return null;
  let n = brut.replace(/[^\d+]/g, "");
  if (n.startsWith("00")) n = `+${n.slice(2)}`;
  // Numéro sénégalais à 9 chiffres saisi sans indicatif
  if (/^(3|7)\d{8}$/.test(n)) n = `+221${n}`;
  if (n.startsWith("+221")) return /^\+221(3|7)\d{8}$/.test(n) ? n : null;
  return /^\+[1-9]\d{7,14}$/.test(n) ? n : null;
}

export function valider(entree: Record<string, unknown>): { ok: true; devis: Devis } | { ok: false; erreurs: Erreurs } {
  const erreurs: Erreurs = {};
  const nom = ligne(entree.nom);
  const telBrut = ligne(entree.telephone);
  const email = ligne(entree.email).toLowerCase();
  const ville = ligne(entree.ville);
  const nature = ligne(entree.nature);
  const message = texte(entree.message);

  if (nom.length < 2) erreurs.nom = "Indiquez votre nom et votre prénom.";
  else if (nom.length > limites.nom) erreurs.nom = `Limitez le nom à ${limites.nom} caractères.`;

  const telephone = telBrut.length <= limites.telephone ? normaliserTelephone(telBrut) : null;
  if (!telBrut) erreurs.telephone = "Indiquez un numéro où vous joindre.";
  else if (!telephone)
    erreurs.telephone = "Ce numéro semble incomplet. Exemple : 77 000 00 00, ou +33… depuis l’étranger.";

  if (email && (email.length > limites.email || !/^[^\s@<>"',;:\\()[\]]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(email)))
    erreurs.email = "Vérifiez l’adresse e-mail, ou laissez ce champ vide.";

  if (ville.length < 2) erreurs.ville = "Indiquez la ville ou la région du chantier.";
  else if (ville.length > limites.ville) erreurs.ville = `Limitez la ville à ${limites.ville} caractères.`;

  if (!(natures as readonly string[]).includes(nature)) erreurs.nature = "Choisissez la nature du projet.";

  if (message.length < messageMin) erreurs.message = "Décrivez votre projet en une phrase au moins.";
  else if (message.length > limites.message) erreurs.message = `Limitez le message à ${limites.message} caractères.`;

  if (Object.keys(erreurs).length || !telephone) return { ok: false, erreurs };
  return { ok: true, devis: { nom, telephone, email, ville, nature, message } };
}
