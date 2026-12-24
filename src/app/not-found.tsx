import Link from "next/link";

export default function Introuvable() {
  return (
    <section className="incident">
      <h1>Cette ouverture ne mène nulle part</h1>
      <p>La page a été déplacée ou l’adresse comporte une erreur.</p>
      <div className="actions">
        <Link href="/" className="bouton">Revenir à l’accueil</Link>
        <Link href="/realisations" className="lien">Voir les réalisations</Link>
      </div>
    </section>
  );
}
