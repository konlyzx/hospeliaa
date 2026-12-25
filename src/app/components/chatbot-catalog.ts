import type { WasiProperty } from "@/services/wasi";
import { matchesCatalogPreset } from "@/lib/catalog-presets";
import { generateSlug } from "@/utils/textUtils";

export type CatalogPreferences = { area?: string; budget?: number };
type Row = Pick<WasiProperty, "id_property" | "title" | "zone_label" | "location_label" | "rent_price" | "for_rent" | "rents_type_label">;

export const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
export const areaFrom = (value: string) => {
  const clean = normalize(value);
  if (/\b(norte|north)\b/.test(clean)) return "norte";
  if (/\b(sur|south)\b/.test(clean)) return "sur";
  if (/\b(toda? cali|cualquier zona|sin preferencia|anywhere|any area)\b/.test(clean)) return "cali";
  return undefined;
};

export function budgetFrom(question: string) {
  const plain = normalize(question);
  const scaled = plain.match(/\b(\d+(?:[.,]\d{1,2})?)\s*(millones?|millon(?:es)?|million|mil|k|m)\b/);
  if (scaled) {
    const value = Number(scaled[1].replace(",", ".")) * (/^(mil|k)$/.test(scaled[2]) ? 1e3 : 1e6);
    return value >= 50000 && value <= 1e9 ? Math.round(value) : undefined;
  }
  const amount = plain.match(/(?:^|[^\d])(\d{1,3}(?:[., ]\d{3}){1,2}|\d{5,9})(?!\d)/)?.[1];
  const value = Number(amount?.replace(/\D/g, ""));
  return value >= 50000 && value <= 1e9 ? value : undefined;
}

export async function findLodgings(requested: CatalogPreferences, areaAnswer: string, signal: AbortSignal) {
  const response = await fetch("/api/wasi/properties?city=132&availability=1&scope=3&take=100&order=desc&order_by=created_at", { signal });
  if (!response.ok) throw new Error("Catalog request failed");
  const body = await response.json() as { success?: boolean; data?: Record<string, unknown> };
  if (!body.success || !body.data) throw new Error("Catalog unavailable");
  const rentals = Object.values(body.data).filter((item): item is Row & WasiProperty => {
    if (!item || typeof item !== "object") return false;
    const p = item as Partial<Row>;
    return Number.isSafeInteger(Number(p.id_property)) && Number(p.id_property) > 0
      && typeof p.title === "string" && /^(true|1)$/i.test(String(p.for_rent));
  });
  const answer = normalize(areaAnswer);
  const labelIn = (value?: string) => {
    const clean = normalize(value ?? "");
    return clean.length >= 4 && clean !== "cali" && answer.includes(clean);
  };
  const named = rentals.find((p) => labelIn(p.zone_label) || labelIn(p.location_label));
  const area = requested.area ?? (named ? (labelIn(named.zone_label) ? named.zone_label : named.location_label) : undefined);
  if (!area) return { area, results: [] };
  const results = rentals.filter(p => {
    if (requested.budget && (!(Number(p.rent_price) > 0) || Number(p.rent_price) > requested.budget)) return false;
    if (area === "cali") return true;
    if (area === "norte" || area === "sur") return matchesCatalogPreset(p, area);
    return [p.zone_label, p.location_label].some(value => normalize(value ?? "") === normalize(area));
  }).slice(0, 3).map(p => ({
    label: p.title,
    href: "/propiedad/" + generateSlug(p.title) + "-" + Number(p.id_property),
  }));
  return { area, results };
}
