/** Affiche une information, ou signale clairement qu'elle reste à fournir. */
export function Info({ valeur, quoi }: { valeur: string | null; quoi: string }) {
  return valeur ? <>{valeur}</> : <mark className="manquant">À compléter : {quoi}</mark>;
}
