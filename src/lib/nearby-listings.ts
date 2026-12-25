import type { WasiProperty } from "@/services/wasi";
import { wasiFlag } from "./property-facts";

type Location = Pick<WasiProperty, "id_city" | "city_label" | "id_zone" | "zone_label" | "location_label" | "title">;
type Listing = Location & Pick<WasiProperty, "id_property" | "for_rent" | "for_sale">;
type Sector = "norte" | "sur" | "oeste" | "oriente" | "centro";

const sectors: Record<Sector, RegExp> = {
  norte: /\b(norte|la flora|chipichape|san vicente|granada|versalles|santa monica|vipasa|menga)\b/,
  sur: /\b(sur|valle del lili|bochalema|pance|ciudad jardin|ciudad pacifica|capri|el ingenio|el refugio|caney|melendez|univalle)\b/,
  oeste: /\b(oeste|occidente|bellavista|bella vista|el penon|santa teresita|santa rita|cristales|arboledas|normandia|aguacatal)\b/,
  oriente: /\b(oriente|este|aguablanca)\b/,
  centro: /\b(centro|san nicolas|san pedro|san antonio|la merced)\b/,
};

function words(value?: string) {
  return String(value ?? "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
}

function identifiedSector(value: string) {
  const found = (Object.keys(sectors) as Sector[]).filter(s => sectors[s].test(value));
  return found.length === 1 ? found[0] : null;
}

export function listingSector(property: Location) {
  const location = words(property.zone_label || property.location_label);
  const matches = (Object.keys(sectors) as Sector[]).filter(s => sectors[s].test(location));
  if (matches.length > 1) return null;
  return matches[0] ?? identifiedSector(words(property.title));
}

function sameCity(a: Location, b: Location) {
  const idA = Number(a.id_city), idB = Number(b.id_city);
  if (idA > 0 && idB > 0) return idA === idB;
  const city = words(a.city_label);
  return !!city && city === words(b.city_label);
}

function neighborhood(a: Location, b: Location) {
  if (Number(a.id_zone) > 0 && Number(a.id_zone) === Number(b.id_zone)) return true;
  const zone = words(a.zone_label);
  return !!zone && zone !== words(a.city_label) && zone === words(b.zone_label);
}

function comparableIntent(a: Listing, b: Listing) {
  const aRent = wasiFlag(a.for_rent) === "yes";
  const aSale = wasiFlag(a.for_sale) === "yes";
  const bRent = wasiFlag(b.for_rent) === "yes";
  const bSale = wasiFlag(b.for_sale) === "yes";
  return aRent || aSale ? (aRent && bRent) || (aSale && bSale) : bRent || bSale;
}

function tieOrder(seed: number, id: number) {
  // Rotate ties without reshuffling the neighborhood/sector priority.
  return (((id ^ seed) * 1664525 + 1013904223) >>> 0) / 4294967296;
}

export function selectNearby<T extends Listing>(property: Listing, catalog: readonly T[], limit = 4, seed = Number(Date.now() / 86400000) | 0) {
  const origin = listingSector(property);
  const seen = new Set<number>();
  return catalog.flatMap(candidate => {
    const id = Number(candidate.id_property);
    if (!Number.isSafeInteger(id) || id < 1 || id === Number(property.id_property) || seen.has(id) ||
      !sameCity(property, candidate) || !comparableIntent(property, candidate) ||
      !/\b(apartamentos?|aparta\s*estudios?|apart\s*estudios?|lofts?)\b/.test(words(candidate.title))) return [];
    const sector = listingSector(candidate);
    if (origin && sector && origin !== sector) return [];
    const rank = neighborhood(property, candidate) ? 0 : origin && origin === sector ? 1 : -1;
    if (rank === -1) return [];
    seen.add(id);
    return [{ candidate, rank, shuffle: tieOrder(seed ^ Number(property.id_property), id) }];
  }).sort((a, b) => a.rank - b.rank || a.shuffle - b.shuffle)
    .slice(0, limit).map(({ candidate }) => candidate);
}
