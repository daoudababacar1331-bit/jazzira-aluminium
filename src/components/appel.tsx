import Link from "next/link";

export function Appel() {
  return (
    <section className="appel">
      <div className="appel__contenu">
        <h2>Une ouverture à équiper&nbsp;?</h2>
        <p>Décrivez-la en quelques lignes et joignez une photo du chantier. C’est la base d’un devis juste.</p>
        <Link href="/devis" className="bouton">Demander un devis</Link>
      </div>
    </section>
  );
}
