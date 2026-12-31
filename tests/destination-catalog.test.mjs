
import test from 'node:test'
import assert from 'node:assert/strict'
import { selectDestinationProperties, matchesCatalogPreset } from '../src/lib/catalog-presets.ts'

const listing = (id, overrides = {}) => ({
  id_property: id, id_city: 132, for_rent: 'true', id_availability: '1',
  availability_label: 'Available', rents_type_label: 'Monthly', zone_label: 'Bochalema',
  title: 'Apartment', ...overrides
})
const monthly = listing(8960668, { title: 'Alojamiento por dias' })
const north = listing(8989240, { zone_label: 'La Flora', title: 'Bochalema Univalle Sur' })
const rented = listing(8960696, { id_availability: '2', availability_label: 'Rented' })
const available = listing(8960680)
const daily = listing(1, { rents_type_label: 'Daily' })
const univalle = listing(2, { zone_label: 'Ciudad Jardin' })
const unknown = listing(3, { zone_label: '', title: 'Bochalema' })
const sale = listing(4, { for_rent: 'false' })
const otherCity = listing(5, { id_city: 100 })
const contradiction = listing(6, { availability_label: 'Rented' })
const rows = [monthly, north, rented, available, daily, univalle, unknown, sale, otherCity, contradiction, available]
const ids = slug => selectDestinationProperties(rows, slug).map(p => p.id_property)

test('daily: only explicit daily rents, never monthly titles', () => {
  assert.deepEqual(ids('apartamentos-por-dias-en-cali'), [1])
  assert.equal(matchesCatalogPreset(monthly, 'por-dias'), false)
  assert.equal(matchesCatalogPreset(listing(7, { rents_type_label: 'Nightly' }), 'por-dias'), true)
  assert.equal(matchesCatalogPreset(listing(8, { rents_type_label: '' }), 'por-dias'), false)
})
test('Bochalema: location, rent, availability, city and deduplication', () => {
  assert.deepEqual(ids('apartamentos-en-bochalema'), [8960668, 8960680, 1])
})
test('Univalle: actual local sectors, never La Flora', () => {
  assert.deepEqual(ids('apartamentos-cerca-de-univalle'), [2])
})
test('Sur: valid sectors only', () => {
  assert.deepEqual(ids('apartamentos-en-el-sur-de-cali'), [8960668, 8960680, 1, 2])
})
test('unknown destination returns no listings', () => {
  assert.deepEqual(ids('unknown'), [])
})
