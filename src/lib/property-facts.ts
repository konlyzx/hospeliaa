type WasiFlag = "yes" | "no" | undefined;

function normalized(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function wasiFlag(value: unknown): WasiFlag {
  if (value === true || value === 1) return "yes";
  if (value === false || value === 0) return "no";
  if (typeof value !== "string") return;
  const key = normalized(value.trim());
  if (["1", "true", "si"].includes(key)) return "yes";
  if (["0", "false", "no"].includes(key)) return "no";
}

export function furnishedStatus(value: unknown, title: string, amenities: string[] = []): WasiFlag {
  const published = normalized(title);
  const unfurnished = /\b(?:sin amoblar|sin amueblar|no amoblad[oa]s?|no amueblad[oa]s?|sin muebles)\b/;
  const furnished = /\b(?:amoblad[oa]s?|amueblad[oa]s?)\b/;
  const remaining = published.replace(new RegExp(unfurnished.source, "g"), "");
  const hasYes = furnished.test(remaining) ||
    amenities.some(label => /^(?:amoblad[oa]s?|amueblad[oa]s?)$/.test(normalized(label).trim()));
  const hasNo = unfurnished.test(published);
  const direct = wasiFlag(value);
  if ((hasYes && (hasNo || direct === "no")) || (hasNo && direct === "yes")) return;
  return direct ?? (hasYes ? "yes" : hasNo ? "no" : undefined);
}

export function featureLabels(value: unknown) {
  const items = Array.isArray(value) ? value : value && typeof value === "object" ? Object.values(value) : [];
  const kept = new Map<string, string>();
  for (const item of items) {
    if (!item || typeof item !== "object") continue;
    const label = [item.nombre, item.name].find(v => typeof v === "string" && v.trim().length)?.trim();
    if (label) kept.set(normalized(label), label);
  }
  return [...kept.values()];
}

export function positiveNumber(value: unknown) {
  if (typeof value !== "string" && typeof value !== "number") return;
  const amount = Number(value);
  return Number.isFinite(amount) && amount > 0 ? amount : undefined;
}

export function colombiaToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const part = (key: "year" | "month" | "day") => parts.find(({ type }) => type === key)?.value ?? "";
  return [part("year"), part("month"), part("day")].join("-");
}

function isoDate(value: string) {
  const date = new Date(value + "T00:00:00Z");
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(date.valueOf()) &&
    date.toISOString().slice(0, 10) === value;
}

export function dayAfter(value: string) {
  if (!isoDate(value)) return "";
  const next = new Date(value + "T00:00:00Z");
  next.setUTCDate(next.getUTCDate() + 1);
  return next.toISOString().slice(0, 10);
}

export function bookingError(arrival: string, departure: string, guests: string, today: string) {
  if (!isoDate(arrival) || !isoDate(departure)) return "Selecciona la llegada y la salida.";
  if (arrival < today) return "La llegada no puede ser anterior a hoy.";
  if (departure <= arrival) return "La salida debe ser posterior a la llegada.";
  if (!Number.isSafeInteger(Number(guests)) || Number(guests) < 1) return "Indica una cantidad válida de huéspedes.";
}

export function bookingMessage(title: string, id: number, arrival: string, departure: string, guests: string) {
  const date = (value: string) => value.split("-").reverse().join("/");
  const count = Number(guests);
  return [
    `Hola, quisiera solicitar una reserva para ${title} (ID: ${id}).`,
    `Llegada: ${date(arrival)}`,
    `Salida: ${date(departure)}`,
    `Huéspedes: ${count}`,
    "¿Me confirman si hay disponibilidad y cuáles son las condiciones?",
  ].join("\n");
}
