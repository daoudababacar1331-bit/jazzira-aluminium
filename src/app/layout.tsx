import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { Entete } from "@/components/entete";
import { Pied } from "@/components/pied";
import { urlSite } from "@/lib/env";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--police", display: "swap" });

const description =
  "Baies et fenêtres coulissantes, volets roulants, façades vitrées et garde-corps en verre au Sénégal. Découvrez les réalisations de JAZZIRA ALUMINIUM et demandez un devis.";

export const metadata: Metadata = {
  metadataBase: new URL(urlSite()),
  title: { default: "JAZZIRA ALUMINIUM | Menuiserie aluminium au Sénégal", template: "%s | JAZZIRA ALUMINIUM" },
  description,
  openGraph: { type: "website", locale: "fr_SN", siteName: "JAZZIRA ALUMINIUM", description, images: [{ url: "/partage.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  // Les déploiements de prévisualisation ne doivent pas être référencés
  robots: process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production" ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#F7F7F7" };

export default async function Racine({ children }: { children: ReactNode }) {
  // Rendu à la requête : indispensable au nonce de la CSP (voir src/proxy.ts)
  await connection();
  return (
    <html lang="fr" className={bricolage.variable} data-scroll-behavior="smooth">
      <body>
        <a className="evitement" href="#contenu">Aller au contenu</a>
        <Entete />
        <main id="contenu" tabIndex={-1}>{children}</main>
        <Pied />
      </body>
    </html>
  );
}
