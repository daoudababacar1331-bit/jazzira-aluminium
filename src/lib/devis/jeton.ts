import { createHmac, timingSafeEqual } from "node:crypto";

const MIN_MS = 3_000; // un humain ne remplit pas le formulaire en moins de 3 s
const MAX_MS = 12 * 3_600_000;

const signer = (instant: string, secret: string) =>
  createHmac("sha256", secret).update(`devis:${instant}`).digest("base64url");

export function creerJeton(secret: string, maintenant = Date.now()) {
  const instant = String(maintenant);
  return `${instant}.${signer(instant, secret)}`;
}

export function verifierJeton(jeton: unknown, secret: string, maintenant = Date.now()): "ok" | "invalide" | "expire" {
  if (typeof jeton !== "string" || jeton.length > 100) return "invalide";
  const [instant, signature, reste] = jeton.split(".");
  if (!instant || !signature || reste !== undefined || !/^\d{13}$/.test(instant)) return "invalide";
  const attendu = Buffer.from(signer(instant, secret));
  const recu = Buffer.from(signature);
  if (attendu.length !== recu.length || !timingSafeEqual(attendu, recu)) return "invalide";
  const age = maintenant - Number(instant);
  if (age > MAX_MS) return "expire";
  return age < MIN_MS ? "invalide" : "ok";
}
