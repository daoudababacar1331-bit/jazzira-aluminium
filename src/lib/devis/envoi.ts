import type { Devis } from "./champs.ts";

type Config = { cle: string; expediteur: string; destinataire: string };
type Piece = { filename: string; content: string };

/** Envoie la demande par e-mail, en texte brut (aucun HTML : rien à injecter). */
export async function envoyer(d: Devis, pieces: Piece[], c: Config, idempotence: string) {
  const text = [
    `Nouvelle demande de devis reçue depuis le site.`,
    ``,
    `Nom : ${d.nom}`,
    `Téléphone : ${d.telephone}`,
    `E-mail : ${d.email || "non communiqué"}`,
    `Ville ou région : ${d.ville}`,
    `Nature du projet : ${d.nature}`,
    `Photos jointes : ${pieces.length}`,
    ``,
    `Message :`,
    d.message,
  ].join("\n");

  const reponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${c.cle}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotence,
    },
    body: JSON.stringify({
      from: c.expediteur,
      to: [c.destinataire],
      ...(d.email ? { reply_to: [d.email] } : {}),
      subject: `Demande de devis : ${d.nature} (${d.ville})`,
      text,
      ...(pieces.length ? { attachments: pieces } : {}),
    }),
    signal: AbortSignal.timeout(15_000),
    cache: "no-store",
  });
  if (!reponse.ok) throw new Error(`envoi ${reponse.status}`);
}
