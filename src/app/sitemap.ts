import type { MetadataRoute } from "next";
import { realisations } from "@/contenu/realisations";
import { urlSite } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/savoir-faire", "/realisations", "/devis", "/politique-de-confidentialite", "/mentions-legales"];
  return [...pages, ...realisations.map((r) => `/realisations/${r.slug}`)].map((p) => ({ url: `${urlSite()}${p}` }));
}
