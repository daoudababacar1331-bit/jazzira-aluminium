/**
 * Logo officiel vectorisé, proportions d'origine.
 * Sur fond sombre, seul le mot JAZZIRA passe en blanc cassé pour rester lisible.
 */
export function Logo({ fond = "clair" }: { fond?: "clair" | "sombre" }) {
  // eslint-disable-next-line @next/next/no-img-element -- SVG statique, rien à optimiser
  return <img className="logo" src={`/marque/logo-${fond}.svg`} alt="JAZZIRA ALUMINIUM" width={1502} height={454} />;
}
