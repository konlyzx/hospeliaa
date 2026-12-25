import type { MetadataRoute } from "next";
import { absoluteSiteUrl, isIndexableEnvironment } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexableEnvironment) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] },
    sitemap: absoluteSiteUrl("/sitemap.xml"),
  };
}
