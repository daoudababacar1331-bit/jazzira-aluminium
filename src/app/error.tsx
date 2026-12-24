"use client";

export default function Erreur({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="incident">
      <h1>La page n’a pas pu s’afficher</h1>
      <p>Le problème vient du site, pas de votre appareil. Réessayez, ou revenez dans quelques minutes.</p>
      <div className="actions">
        <button type="button" className="bouton" onClick={reset}>Réessayer</button>
      </div>
    </section>
  );
}
