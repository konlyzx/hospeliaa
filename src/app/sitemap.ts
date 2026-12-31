import type { MetadataRoute } from "next";
import { posts, categories } from "@/content/blog/posts";
import { wasiService, type WasiProperty } from "@/services/wasi";
import { absoluteSiteUrl } from "@/lib/seo";
import { INDEXABLE_STATIC_PATHS } from "@/lib/seo-routes";
import { generateSlug } from "@/utils/textUtils";

export const revalidate = 3600;

function lastModified(value?: string) {
  const date = value ? new Date(value) : undefined;
  return date && Number.isFinite(date.getTime()) ? date : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = new Map<string, MetadataRoute.Sitemap[number]>();

  function add(path: string, date?: string) {
    const url = absoluteSiteUrl(path);
    if (!routes.has(url)) routes.set(url, { url, lastModified: lastModified(date) });
  }

  INDEXABLE_STATIC_PATHS.forEach((path) => add(path));
  categories.forEach((category) => add(`/blog/categoria/${encodeURIComponent(category)}`));
  posts.forEach((post) => add(`/blog/${encodeURIComponent(post.slug)}`, post.updatedAt ?? post.date));

  const results = await Promise.allSettled(
    (["created_at", "visits"] as const).map((order_by) =>
      wasiService.searchProperties({ scope: 3, id_availability: 1, take: 100, order: "desc", order_by })
    )
  );
  const ids = new Set<number>();
  for (const result of results) {
    if (result.status !== "fulfilled") continue;
    for (const [key, value] of Object.entries(result.value)) {
      if (!/^\d+$/.test(key) || !value || typeof value !== "object") continue;
      const property = value as WasiProperty;
      const id = Number(property.id_property);
      const slug = generateSlug(property.title || "");
      if (!Number.isSafeInteger(id) || id < 1 || !slug || ids.has(id)) continue;
      ids.add(id);
      add(`/propiedad/${slug}-${id}`, property.updated_at);
    }
  }
  return [...routes.values()];
}
