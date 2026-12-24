import { createHmac } from "node:crypto";

export const FENETRE_S = 3600;
const MAX_PAR_IP = 8;
const MAX_GLOBAL = 100; // protège le quota d'envoi d'e-mails

type Redis = { url: string; jeton: string } | null;
const memoire = new Map<string, { n: number; fin: number }>();

function compterMemoire(cle: string, maintenant: number) {
  if (memoire.size > 5000) for (const [k, v] of memoire) if (v.fin <= maintenant) memoire.delete(k);
  if (memoire.size > 10000) memoire.clear();
  const actuel = memoire.get(cle);
  if (!actuel || actuel.fin <= maintenant) {
    memoire.set(cle, { n: 1, fin: maintenant + FENETRE_S * 1000 });
    return 1;
  }
  return ++actuel.n;
}

async function compterRedis(redis: NonNullable<Redis>, cles: string[]): Promise<number[]> {
  const reponse = await fetch(`${redis.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${redis.jeton}`, "Content-Type": "application/json" },
    body: JSON.stringify(cles.flatMap((c) => [["INCR", c], ["EXPIRE", c, FENETRE_S, "NX"]])),
    signal: AbortSignal.timeout(2000),
    cache: "no-store",
  });
  if (!reponse.ok) throw new Error(`redis ${reponse.status}`);
  const lignes = (await reponse.json()) as { result?: unknown }[];
  return cles.map((_, i) => {
    const n = lignes[i * 2]?.result;
    if (typeof n !== "number") throw new Error("redis réponse inattendue");
    return n;
  });
}

/** true = la requête peut continuer. L'adresse IP n'est jamais stockée en clair. */
export async function autoriser(ip: string, secret: string, redis: Redis, maintenant = Date.now()) {
  const tranche = Math.floor(maintenant / (FENETRE_S * 1000));
  const empreinte = createHmac("sha256", secret).update(`ip:${tranche}:${ip}`).digest("base64url").slice(0, 22);
  const cles = [`devis:ip:${empreinte}`, `devis:tous:${tranche}`];
  let compte: number[] | null = null;
  if (redis) {
    try {
      compte = await compterRedis(redis, cles);
    } catch {
      console.error("devis: limiteur partagé indisponible, repli en mémoire");
    }
  }
  compte ??= cles.map((c) => compterMemoire(c, maintenant));
  return (compte[0] ?? 0) <= MAX_PAR_IP && (compte[1] ?? 0) <= MAX_GLOBAL;
}
