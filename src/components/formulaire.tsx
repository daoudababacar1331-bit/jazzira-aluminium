"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { limites, maxOctetsPhotos, maxPhotos, natures, valider, type Champ, type Erreurs } from "@/lib/devis/champs";

/** Réduit la photo dans le navigateur : envoi rapide sur mobile, et position GPS supprimée au passage. */
async function alleger(fichier: File): Promise<Blob> {
  const image = await createImageBitmap(fichier, { imageOrientation: "from-image" });
  const echelle = Math.min(1, 1600 / Math.max(image.width, image.height));
  const toile = document.createElement("canvas");
  toile.width = Math.round(image.width * echelle);
  toile.height = Math.round(image.height * echelle);
  toile.getContext("2d")!.drawImage(image, 0, 0, toile.width, toile.height);
  image.close();
  return new Promise((ok, ko) => toile.toBlob((b) => (b ? ok(b) : ko(new Error("conversion"))), "image/jpeg", 0.8));
}

const ordre: Champ[] = ["nom", "telephone", "email", "ville", "nature", "message", "photos"];

export function Formulaire({ jeton }: { jeton: string | null }) {
  const router = useRouter();
  const formulaire = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [avis, setAvis] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const [recu, setRecu] = useState(false);

  useEffect(() => {
    if (recu) confirmation.current?.focus();
  }, [recu]);

  function signaler(e: Erreurs, message: string) {
    setErreurs(e);
    setAvis(message);
    const premier = ordre.find((c) => e[c]);
    if (premier) (formulaire.current?.elements.namedItem(premier) as HTMLElement | null)?.focus();
  }

  async function soumettre(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (envoi || !jeton) return;
    const donnees = new FormData(ev.currentTarget);
    const local = valider(Object.fromEntries(donnees));
    const photos = donnees.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
    const e: Erreurs = local.ok ? {} : { ...local.erreurs };
    if (photos.length > maxPhotos) e.photos = `Joignez ${maxPhotos} photos au maximum.`;
    if (Object.keys(e).length) return signaler(e, "Certains champs sont à corriger.");

    setEnvoi(true);
    setErreurs({});
    setAvis(null);
    try {
      donnees.delete("photos");
      let total = 0;
      for (const p of photos) {
        let image: Blob;
        try {
          image = await alleger(p);
        } catch {
          return signaler({ photos: `« ${p.name} » ne peut pas être lue. Choisissez une photo JPEG, PNG ou WebP.` }, "Vérifiez les photos jointes.");
        }
        total += image.size;
        donnees.append("photos", image, "photo.jpg");
      }
      if (total > maxOctetsPhotos) return signaler({ photos: "Les photos sont trop lourdes. Retirez-en une." }, "Vérifiez les photos jointes.");

      const reponse = await fetch("/api/devis", { method: "POST", body: donnees });
      const corps = (await reponse.json().catch(() => null)) as { ok?: boolean; message?: string; erreurs?: Erreurs; code?: string } | null;
      if (reponse.ok && corps?.ok) return setRecu(true);
      if (corps?.code === "jeton") router.refresh();
      signaler(corps?.erreurs ?? {}, corps?.message ?? "L’envoi a échoué et votre demande n’a pas été transmise. Réessayez dans quelques minutes.");
    } catch {
      signaler({}, "Connexion interrompue : votre demande n’a pas été transmise. Vérifiez le réseau et renvoyez-la.");
    } finally {
      setEnvoi(false);
    }
  }

  if (recu)
    return (
      <div className="formulaire formulaire--recu" ref={confirmation} tabIndex={-1} role="status">
        <h2>Demande envoyée</h2>
        <p>Elle est partie vers la boîte de JAZZIRA ALUMINIUM. L’équipe vous répondra au numéro indiqué.</p>
        <Link href="/realisations" className="lien">Voir les réalisations</Link>
      </div>
    );

  const champ = (nom: Champ, libelle: string, controle: (p: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode, aide?: string) => {
    const erreur = erreurs[nom];
    const decrit = [aide && `${nom}-aide`, erreur && `${nom}-erreur`].filter(Boolean).join(" ") || undefined;
    return (
      <div className={`champ champ--${nom}`}>
        <label htmlFor={nom}>{libelle}</label>
        {controle({ id: nom, name: nom, "aria-invalid": Boolean(erreur), "aria-describedby": decrit })}
        {aide && <small id={`${nom}-aide`}>{aide}</small>}
        {erreur && <p id={`${nom}-erreur`} className="champ__erreur">{erreur}</p>}
      </div>
    );
  };

  return (
    <form ref={formulaire} className="formulaire" onSubmit={soumettre} noValidate method="post" action="/api/devis" encType="multipart/form-data">
      {!jeton && (
        <p className="formulaire__avis" role="note">
          <strong>L’envoi en ligne n’est pas encore activé.</strong> Vous pouvez consulter le formulaire, mais aucune demande ne partira tant que la boîte de réception n’est pas reliée.
        </p>
      )}
      <noscript>
        <p className="formulaire__avis">Activez JavaScript pour envoyer votre demande.</p>
      </noscript>
      <input type="hidden" name="jeton" value={jeton ?? ""} />
      <div className="formulaire__piege" aria-hidden>
        <label htmlFor="site_web">Ne pas remplir</label>
        <input id="site_web" name="site_web" tabIndex={-1} autoComplete="off" />
      </div>
      {champ("nom", "Nom et prénom", (p) => <input {...p} required autoComplete="name" maxLength={limites.nom} />)}
      {champ("telephone", "Téléphone", (p) => <input {...p} required type="tel" autoComplete="tel" maxLength={limites.telephone} />)}
      {champ("email", "E-mail (facultatif)", (p) => <input {...p} type="email" autoComplete="email" maxLength={limites.email} />)}
      {champ("ville", "Ville ou région du chantier", (p) => <input {...p} required autoComplete="address-level2" maxLength={limites.ville} />)}
      {champ("nature", "Nature du projet", (p) => (
        <select {...p} required defaultValue="">
          <option value="" disabled>Choisir</option>
          {natures.map((n) => <option key={n}>{n}</option>)}
        </select>
      ))}
      {champ("message", "Votre projet", (p) => <textarea {...p} required rows={6} maxLength={limites.message} />)}
      {champ("photos", "Photos (facultatif)", (p) => <input {...p} type="file" multiple accept="image/jpeg,image/png,image/webp" />, `${maxPhotos} photos au maximum, en JPEG, PNG ou WebP. Elles sont allégées avant l’envoi.`)}
      <p className="formulaire__info">
        Ces informations servent uniquement à traiter votre demande. Détails dans la <Link href="/politique-de-confidentialite">politique de confidentialité</Link>.
      </p>
      <p className="formulaire__statut" role="alert">{avis}</p>
      <button type="submit" className="bouton" disabled={!jeton || envoi}>{envoi ? "Envoi en cours…" : "Envoyer la demande"}</button>
    </form>
  );
}
