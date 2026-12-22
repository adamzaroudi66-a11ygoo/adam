import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateIrrigationEstimate,
  filterCatalogItems,
  formatQuoteReference,
  getCropSeasonProtocol,
  validateQuoteForm,
  type CatalogItem,
  type CropProtocol,
} from './agriculture';

const sampleCatalog: CatalogItem[] = [
  {
    id: 'drip-pc',
    category: 'irrigation',
    sku: 'IRR-204',
    specBadge: '16mm · 2.0 L/h',
    priceUnitEn: 'per 400m coil',
    priceUnitFr: 'par bobine de 400m',
    nameEn: 'Pressure-Compensated Drip Line',
    nameFr: 'Gaine goutte-à-goutte autorégulante',
    summaryEn: 'Anti-clog emitters for Gharb orchards',
    summaryFr: 'Goutteurs anti-colmatage pour vergers du Gharb',
    descriptionEn: 'Built for uniform discharge.',
    descriptionFr: 'Conçue pour un débit uniforme.',
    specs: [],
    availabilityEn: 'In stock',
    availabilityFr: 'En stock',
  },
  {
    id: 'bio-kelp',
    category: 'nutrition',
    sku: 'NUT-118',
    specBadge: 'NPK + Seaweed',
    priceUnitEn: 'per 20L drum',
    priceUnitFr: 'par bidon de 20L',
    nameEn: 'Organic Citrus Biostimulant',
    nameFr: 'Biostimulant organique agrumes',
    summaryEn: 'Supports root growth and flowering',
    summaryFr: 'Favorise l’enracinement et la floraison',
    descriptionEn: 'Cold-pressed extract.',
    descriptionFr: 'Extrait pressé à froid.',
    specs: [],
    availabilityEn: 'In stock',
    availabilityFr: 'En stock',
  },
];

test('filterCatalogItems filters by category and bilingual search query', () => {
  assert.equal(filterCatalogItems(sampleCatalog, 'all', '').length, 2);
  assert.equal(filterCatalogItems(sampleCatalog, 'irrigation', '').length, 1);
  assert.equal(filterCatalogItems(sampleCatalog, 'all', 'agrumes')[0].id, 'bio-kelp');
  assert.equal(filterCatalogItems(sampleCatalog, 'seeds', '').length, 0);
  assert.equal(filterCatalogItems(sampleCatalog, 'all', 'IRR-204')[0].id, 'drip-pc');
});

test('validateQuoteForm catches empty and invalid inputs without bypassing', () => {
  const emptyErrors = validateQuoteForm(
    {
      fullName: '',
      contact: '',
      municipality: 'Kénitra',
      hectares: '',
      primaryCrop: 'citrus',
      notes: '',
    },
    'en'
  );
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.contact);
  assert.ok(emptyErrors.hectares);

  const badContact = validateQuoteForm(
    {
      fullName: 'Karim Benali',
      contact: '123',
      municipality: 'Sidi Yahya',
      hectares: '12',
      primaryCrop: 'avocado',
      notes: '',
    },
    'fr'
  );
  assert.equal(badContact.fullName, undefined);
  assert.ok(badContact.contact);
  assert.equal(badContact.hectares, undefined);

  const validEmail = validateQuoteForm(
    {
      fullName: 'Salma Idrissi',
      contact: 'salma@domaine-gharb.ma',
      municipality: 'Souk El Arbaa',
      hectares: '25',
      primaryCrop: 'berries',
      notes: 'Need installation',
    },
    'en'
  );
  assert.deepEqual(validEmail, {});

  const validPhone = validateQuoteForm(
    {
      fullName: 'Youssef El Amrani',
      contact: '+212 6 61 48 20 90',
      municipality: 'Kénitra',
      hectares: '8.5',
      primaryCrop: 'citrus',
      notes: '',
    },
    'fr'
  );
  assert.deepEqual(validPhone, {});
});

test('calculateIrrigationEstimate scales with crop, hectares, and soil type', () => {
  const citrusLoam = calculateIrrigationEstimate('citrus', 10, 'loam');
  const citrusSandy = calculateIrrigationEstimate('citrus', 10, 'sandy');
  const citrusClay = calculateIrrigationEstimate('citrus', 10, 'clay');

  assert.equal(citrusLoam.annualM3, 62000);
  assert.ok(citrusSandy.annualM3 > citrusLoam.annualM3);
  assert.ok(citrusClay.annualM3 < citrusLoam.annualM3);
  assert.equal(citrusLoam.annualSavingsM3, Math.round(62000 * 0.38));
  assert.equal(citrusLoam.emitterSpacingCm, 50);
});

test('formatQuoteReference formats padded year-based identifiers', () => {
  assert.equal(formatQuoteReference(7, 2026), 'AAK-2026-0007');
  assert.equal(formatQuoteReference(142, 2026), 'AAK-2026-0142');
});

test('getCropSeasonProtocol selects requested crop with safe fallback', () => {
  const protocols: CropProtocol[] = [
    {
      id: 'citrus',
      nameEn: 'Citrus',
      nameFr: 'Agrumes',
      zoneEn: 'Gharb',
      zoneFr: 'Gharb',
      waterDemandM3HaYear: 6200,
      dripEfficiencyPct: 92,
      peakMonthEn: 'July',
      peakMonthFr: 'Juillet',
      recommendedStockEn: 'Navel',
      recommendedStockFr: 'Navel',
      phases: [],
    },
    {
      id: 'berries',
      nameEn: 'Red Berries',
      nameFr: 'Fruits rouges',
      zoneEn: 'Moulay Bousselham',
      zoneFr: 'Moulay Bousselham',
      waterDemandM3HaYear: 5400,
      dripEfficiencyPct: 94,
      peakMonthEn: 'April',
      peakMonthFr: 'Avril',
      recommendedStockEn: 'Strawberry',
      recommendedStockFr: 'Fraise',
      phases: [],
    },
  ];
  assert.equal(getCropSeasonProtocol(protocols, 'berries').id, 'berries');
  assert.equal(getCropSeasonProtocol(protocols, 'cereals').id, 'citrus');
});
