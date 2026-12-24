import { createHash } from "node:crypto";
import { maxOctetsPhotos, maxPhotos, valider, type Erreurs } from "@/lib/devis/champs";
import { envoyer } from "@/lib/devis/envoi";
import { verifierJeton } from "@/lib/devis/jeton";
import { autoriser, FENETRE_S } from "@/lib/devis/limite";
import { typeImage } from "@/lib/devis/photo";
import { configEnvoi, configRedis } from "@/lib/env";

export const maxDuration = 30;

const MAX_CORPS = 4_400_000;

const refus = (status: number, message: string, plus: { erreurs?: Erreurs; code?: string } = {}, entetes = {}) =>
  Response.json({ ok: false, message, ...plus }, { status, headers: { "Cache-Control": "no-store", ...entetes } });

/** Anti-CSRF : la requête doit provenir d'une page de ce même site. */
function memeOrigine(r: Request) {
  const site = r.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  const origine = r.headers.get("origin");
  const hote = r.headers.get("x-forwarded-host") ?? r.headers.get("host");
  if (!origine || !hote) return false;
  try {
    return new URL(origine).host === hote;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!memeOrigine(request)) return refus(403, "Requête refusée.");

  const config = configEnvoi();
  if (!config) return refus(503, "L’envoi en ligne n’est pas encore activé. Votre demande n’a pas été transmise.");

  if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) return refus(415, "Format non accepté.");
  const taille = Number(request.headers.get("content-length"));
  if (!Number.isFinite(taille) || taille <= 0) return refus(411, "Requête incomplète.");
  if (taille > MAX_CORPS) return refus(413, "Les photos sont trop lourdes. Retirez-en une et renvoyez la demande.");

  // Sur Vercel, ces en-têtes sont écrits par la plateforme et non par le visiteur.
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "inconnue";
  if (!(await autoriser(ip, config.secret, configRedis())))
    return refus(429, "Trop de demandes envoyées depuis cette connexion. Réessayez dans une heure.", {}, { "Retry-After": String(FENETRE_S) });

  let donnees: FormData;
  try {
    donnees = await request.formData();
  } catch {
    return refus(400, "La demande est illisible. Rechargez la page et recommencez.");
  }

  // Pot de miel : champ invisible que seuls les robots remplissent.
  if (donnees.get("site_web")) return refus(400, "La demande n’a pas pu être acceptée.");

  const jeton = verifierJeton(donnees.get("jeton"), config.secret);
  if (jeton !== "ok")
    return refus(400, "Votre session de saisie a expiré. Vos réponses sont conservées : renvoyez la demande.", { code: "jeton" });

  const resultat = valider(Object.fromEntries(["nom", "telephone", "email", "ville", "nature", "message"].map((c) => [c, donnees.get(c)])));
  if (!resultat.ok) return refus(422, "Certains champs sont à corriger.", { erreurs: resultat.erreurs });

  const entrees = donnees.getAll("photos");
  const fichiers = entrees.filter((f): f is File => f instanceof File && f.size > 0);
  const refusPhotos = (photos: string) => refus(422, "Vérifiez les photos jointes.", { erreurs: { photos } });
  if (fichiers.length > maxPhotos) return refusPhotos(`Joignez ${maxPhotos} photos au maximum.`);
  if (fichiers.reduce((s, f) => s + f.size, 0) > maxOctetsPhotos) return refusPhotos("Les photos sont trop lourdes.");

  const pieces = [];
  for (const [i, fichier] of fichiers.entries()) {
    const octets = new Uint8Array(await fichier.arrayBuffer());
    const type = typeImage(octets);
    if (!type) return refusPhotos("Seules les photos JPEG, PNG ou WebP sont acceptées.");
    pieces.push({
      filename: `photo-${i + 1}.${type.ext}`, // le nom d'origine n'est jamais repris
      content: Buffer.from(octets).toString("base64"),
    });
  }

  // Même demande renvoyée après une coupure réseau : Resend n'envoie qu'un seul e-mail.
  const empreinte = createHash("sha256").update(JSON.stringify([donnees.get("jeton"), resultat.devis, pieces])).digest("hex");

  try {
    await envoyer(resultat.devis, pieces, config, empreinte);
  } catch (e) {
    // Journal sans donnée personnelle ni secret
    console.error("devis: échec d'envoi", e instanceof Error ? e.message : "inconnu");
    return refus(502, "L’envoi a échoué et votre demande n’a pas été transmise. Réessayez dans quelques minutes.");
  }
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
