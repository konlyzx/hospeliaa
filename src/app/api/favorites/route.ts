import { unstable_cache } from "next/cache";
import { wasiService } from "@/services/wasi";
import { cleanDescription, generateSlug } from "@/utils/textUtils";
import { positiveNumber, wasiFlag } from "@/lib/property-facts";

const catalog = unstable_cache(async () => {
  const data = await wasiService.searchProperties({
    id_availability: 1, scope: 3, short: true, take: 100, order: "desc", order_by: "created_at",
  });
  return Object.entries(data).flatMap(([key, raw]) => {
    if (!/^\d+$/.test(key) || !raw || typeof raw !== "object") return [];
    const id = Number(raw.id_property);
    if (!Number.isSafeInteger(id) || id <= 0 || typeof raw.title !== "string" || !raw.title.trim()) return [];
    const rent = wasiFlag(raw.for_rent) === "yes";
    const amount = positiveNumber(rent ? raw.rent_price : raw.sale_price);
    const currency = /^[A-Z]{3}$/.test(raw.iso_currency || "") ? raw.iso_currency : "COP";
    const photo = [raw.main_image?.url, raw.main_image?.url_big, raw.main_image?.url_original]
      .find(value => typeof value === "string" && /^https:\/\//.test(value)) || "/zona-default.jpg";
    return [{
      id,
      title: cleanDescription(raw.title),
      zone: raw.zone_label || raw.city_label || "",
      href: "/propiedad/" + generateSlug(raw.title) + "-" + id,
      image: photo,
      price: amount ? new Intl.NumberFormat("es-CO", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount) : null,
      monthly: rent && /^(monthly|mensual)$/i.test(raw.rents_type_label?.trim() || ""),
    }];
  });
}, ["hospelia-saved-public-catalog-v1"], { revalidate: 600 });

export async function GET() {
  try {
    const properties = await catalog();
    return Response.json({ properties }, { headers: { "Cache-Control": "private, max-age=60" } });
  } catch {
    return Response.json({ error: "No se pudieron cargar los alojamientos." }, { status: 503 });
  }
}
