import Link from "next/link";
import { unstable_cache } from "next/cache";
import NearbyStaysRail from "./NearbyStaysRail";
import NearbyStayPhoto from "./NearbyStayPhoto";
import styles from "./NearbyStays.module.css";
import { wasiService, type WasiProperty } from "@/services/wasi";
import { selectNearby } from "@/lib/nearby-listings";
import { positiveNumber, wasiFlag } from "@/lib/property-facts";
import { cleanDescription, generateSlug } from "@/utils/textUtils";

const nearbyCatalog = unstable_cache(
  async (city: number) => {
    const data = await wasiService.searchProperties({
      id_city: city, id_availability: 1, scope: 3, take: 100, order: "desc", order_by: "created_at",
    });
    return Object.entries(data).flatMap(([key, value]) =>
      /^\d+$/.test(key) && value && typeof value === "object" && value.id_property ? [value] : [],
    );
  },
  ["hospelia-nearby-catalog-v1"],
  { revalidate: 600 },
);

export default async function NearbyStays({ property }: { property: WasiProperty }) {
  const city = Number(property.id_city);
  if (!Number.isSafeInteger(city) || city < 1) return null;

  let listings: WasiProperty[];
  try {
    listings = selectNearby(property, await nearbyCatalog(city), 10);
  } catch {
    return null;
  }
  if (!listings.length) return null;

  return (
    <NearbyStaysRail count={listings.length}>
      {listings.map(listing => {
        const title = cleanDescription(listing.title);
        const main = listing.main_image;
        const sources = [...new Set([main?.url_original, main?.url, main?.url_big, "/zona-default.jpg"].filter(
          (src): src is string => typeof src === "string" && /^(https:\/\/|\/(?!\/))/.test(src),
        ))];
        const rent = (wasiFlag(property.for_rent) === "yes" && wasiFlag(listing.for_rent) === "yes") ||
          (wasiFlag(listing.for_sale) !== "yes" && wasiFlag(listing.for_rent) === "yes");
        const amount = positiveNumber(rent ? listing.rent_price : listing.sale_price);
        const currency = /^[A-Z]{3}$/.test(listing.iso_currency || "") ? listing.iso_currency : "COP";
        const price = amount ? new Intl.NumberFormat("es-CO", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount) : null;
        const monthly = rent && /^(monthly|mensual)$/i.test(listing.rents_type_label?.trim() || "");

        return (
          <li key={listing.id_property}>
            <Link href={"/propiedad/" + generateSlug(listing.title) + "-" + listing.id_property} prefetch={false} className={styles.card}>
              <NearbyStayPhoto sources={sources} />
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.rate}>{price ?? "Consultar precio"}{price && monthly ? " / mes" : ""}</p>
            </Link>
          </li>
        );
      })}
    </NearbyStaysRail>
  );
}
