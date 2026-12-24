import "server-only";
import { createHmac } from "node:crypto";

const lire = (nom: string) => process.env[nom]?.trim() || null;

/** Configuration d'envoi, ou null si une variable manque : le formulaire se déclare alors indisponible. */
export function configEnvoi() {
  const cle = lire("RESEND_API_KEY");
  const destinataire = lire("DEVIS_DESTINATAIRE");
  if (!cle || !destinataire) return null;
  // Adresse de test de Resend : elle ne livre qu'au titulaire du compte Resend.
  // Dès qu'un domaine est vérifié, renseigner DEVIS_EXPEDITEUR.
  const expediteur = lire("DEVIS_EXPEDITEUR") ?? "Site JAZZIRA ALUMINIUM <onboarding@resend.dev>";
  // À défaut de FORM_SECRET, la clé de signature est dérivée (sens unique) de la clé d'envoi.
  const propre = lire("FORM_SECRET");
  const secret = propre && propre.length >= 32 ? propre : createHmac("sha256", cle).update("jazzira:formulaire").digest("base64url");
  return { cle, expediteur, destinataire, secret };
}

export function configRedis() {
  const url = lire("UPSTASH_REDIS_REST_URL");
  const jeton = lire("UPSTASH_REDIS_REST_TOKEN");
  return url && jeton ? { url: url.replace(/\/$/, ""), jeton } : null;
}

export function urlSite() {
  const vercel = lire("VERCEL_PROJECT_PRODUCTION_URL");
  return (lire("SITE_URL") ?? (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/$/, "");
}
