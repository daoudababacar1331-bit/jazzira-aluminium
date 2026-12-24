import type { MetadataRoute } from "next";
import { urlSite } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === "preview") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${urlSite()}/sitemap.xml` };
}
