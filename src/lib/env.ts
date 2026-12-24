import "server-only";

const lire = (nom: string) => process.env[nom]?.trim() || null;

/** Configuration d'envoi, ou null si une variable manque : le formulaire se déclare alors indisponible. */
export function configEnvoi() {
  const cle = lire("RESEND_API_KEY");
  const expediteur = lire("DEVIS_EXPEDITEUR");
  const destinataire = lire("DEVIS_DESTINATAIRE");
  const secret = lire("FORM_SECRET");
  if (!cle || !expediteur || !destinataire || !secret || secret.length < 32) return null;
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
