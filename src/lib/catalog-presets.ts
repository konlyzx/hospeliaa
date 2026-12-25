import type { WasiProperty } from '@/services/wasi'

const presets = {
  amoblados: { es: 'Apartamentos amoblados', en: 'Furnished apartments' },
  'por-dias': { es: 'Estadías por días', en: 'Stays by the day' },
  mensual: { es: 'Alquiler mensual', en: 'Monthly rentals' },
  temporal: { es: 'Alquiler temporal', en: 'Temporary rentals' },
  'menor-precio': { es: 'Alquileres: menor precio primero', en: 'Rentals: lowest price first' },
  norte: { es: 'Norte de Cali', en: 'North Cali' },
  sur: { es: 'Sur de Cali', en: 'South Cali' },
  bochalema: { es: 'Bochalema', en: 'Bochalema' },
  univalle: { es: 'Sector Univalle', en: 'Univalle area' },
} as const

export type CatalogPreset = keyof typeof presets

export function presetFromHash(hash: string): CatalogPreset | null {
  const key = hash.match(/^#propiedades\/([a-z-]+)$/)?.[1]
  return key && Object.hasOwn(presets, key) ? key as CatalogPreset : null
}

export function presetLabel(preset: CatalogPreset, en: boolean) {
  return presets[preset][en ? 'en' : 'es']
}

function words(...values: (string | undefined)[]) {
  return values.filter(Boolean).join(' ').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

export function matchesCatalogPreset(property: WasiProperty, preset: CatalogPreset) {
  const title = words(property.title)
  const area = words(property.zone_label, property.location_label)
  const term = words(property.rents_type_label)
  switch (preset) {
    case 'amoblados':
      return property.furnished === 'true' || property.furnished === '1' ||
        /\b(amoblados?|amobladas?|amueblados?|amuebladas?)\b/.test(title)
    case 'por-dias':
      return /\b(dias?|diari[oa]s?|noches?|nocturn[oa]s?|daily|nightly)\b/.test(term) ||
        /\bpor (?:dia|dias|noche|noches)\b/.test(title)
    case 'mensual':
      return /\b(monthly|mensual(?:es)?)\b/.test(term)
    case 'temporal':
      return /\b(temporal(?:es)?|vacacional(?:es)?|dias?|diari[oa]s?|noches?|semanal(?:es)?|daily|nightly|weekly|short.term|temporary|vacation)\b/.test(term) ||
        /\b(alquiler temporal|estadia corta|por dias?|por noches?|por semanas?)\b/.test(title)
    case 'menor-precio':
      return Number(property.rent_price) > 0
    case 'norte':
      return /\b(norte|chipichape|granada|versalles|la flora|prados del norte|santa monica|vipasa|menga|aires de norte)\b/.test(area || title)
    case 'sur':
      return /\b(sur|ciudad jardin|bochalema|valle del lili|pance|el ingenio|ciudad capri|melendez|lili|ciudad pacifica|univalle|mayapan|caney)\b/.test(area || title)
    case 'bochalema':
      return /\bbochalema\b/.test(area || title)
    case 'univalle':
      return /\b(univalle|universidad del valle|melendez|el ingenio|ciudad jardin|mayapan)\b/.test(area || title)
  }
}
