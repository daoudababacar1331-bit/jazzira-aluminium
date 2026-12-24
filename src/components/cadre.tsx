import type { ReactNode } from "react";

/**
 * Cadre de marque : quatre profilés, deux coupes d'onglet, comme dans le logo.
 * `anime` : les profilés s'assemblent à l'arrivée à l'écran (navigateurs compatibles).
 */
export function Cadre({ children, ton = "petrole", anime = false, className = "" }: { children: ReactNode; ton?: "petrole" | "orange"; anime?: boolean; className?: string }) {
  return (
    <div className={`cadre cadre--${ton} ${anime ? "cadre--anime" : ""} ${className}`}>
      <i className="cadre__h" aria-hidden />
      <i className="cadre__g" aria-hidden />
      <i className="cadre__d" aria-hidden />
      <i className="cadre__b" aria-hidden />
      <div className="cadre__vue">{children}</div>
    </div>
  );
}
