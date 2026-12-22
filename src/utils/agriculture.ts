export type Language = 'en' | 'fr';

export type CatalogCategory = 'all' | 'irrigation' | 'nutrition' | 'seeds' | 'equipment';

export type CropId = 'citrus' | 'avocado' | 'berries' | 'cereals';

export type SoilType = 'sandy' | 'loam' | 'clay';

export interface CatalogItem {
  id: string;
  category: Exclude<CatalogCategory, 'all'>;
  sku: string;
  image?: string;
  specBadge: string;
  priceUnitEn: string;
  priceUnitFr: string;
  nameEn: string;
  nameFr: string;
  summaryEn: string;
  summaryFr: string;
  descriptionEn: string;
  descriptionFr: string;
  specs: Array<{ labelEn: string; labelFr: string; value: string }>;
  availabilityEn: string;
  availabilityFr: string;
}

export interface CropProtocol {
  id: CropId;
  nameEn: string;
  nameFr: string;
  zoneEn: string;
  zoneFr: string;
  waterDemandM3HaYear: number;
  dripEfficiencyPct: number;
  peakMonthEn: string;
  peakMonthFr: string;
  recommendedStockEn: string;
  recommendedStockFr: string;
  phases: Array<{
    labelEn: string;
    labelFr: string;
    startMonth: number; // 0 = Jan, 11 = Dec
    durationMonths: number;
    intensity: 'low' | 'medium' | 'high';
    noteEn: string;
    noteFr: string;
  }>;
}

export interface QuoteFormInput {
  fullName: string;
  contact: string;
  municipality: string;
  hectares: string;
  primaryCrop: CropId;
  notes: string;
}

export interface QuoteFormErrors {
  fullName?: string;
  contact?: string;
  hectares?: string;
}

export interface SavedInquiry {
  reference: string;
  createdAt: string;
  fullName: string;
  contact: string;
  municipality: string;
  hectares: number;
  primaryCrop: CropId;
  selectedItems: string[];
  notes: string;
}

export interface IrrigationEstimate {
  dailyM3: number;
  annualM3: number;
  annualSavingsM3: number;
  recommendedLinesPerHa: number;
  emitterSpacingCm: number;
}

export function filterCatalogItems(
  items: CatalogItem[],
  category: CatalogCategory,
  searchQuery: string
): CatalogItem[] {
  const normalized = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const haystack = [
      item.sku,
      item.specBadge,
      item.nameEn,
      item.nameFr,
      item.summaryEn,
      item.summaryFr,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function validateQuoteForm(input: QuoteFormInput, lang: Language): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName =
      lang === 'fr'
        ? 'Veuillez saisir votre nom complet.'
        : 'Please enter your full name.';
  }

  const trimmedContact = input.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedContact);
  const digitsOnly = trimmedContact.replace(/[\s\-+().]/g, '');
  const isPhone = /^\d{9,15}$/.test(digitsOnly);

  if (!isEmail && !isPhone) {
    errors.contact =
      lang === 'fr'
        ? 'Indiquez un numéro de téléphone ou une adresse e-mail valide.'
        : 'Enter a valid Moroccan phone number or email address.';
  }

  const hectaresNum = Number(input.hectares);
  if (!input.hectares.trim() || Number.isNaN(hectaresNum) || hectaresNum <= 0 || hectaresNum > 5000) {
    errors.hectares =
      lang === 'fr'
        ? 'Saisissez une superficie entre 0,1 et 5 000 hectares.'
        : 'Enter a farm surface between 0.1 and 5,000 hectares.';
  }

  return errors;
}

export function calculateIrrigationEstimate(
  crop: CropId,
  hectares: number,
  soil: SoilType
): IrrigationEstimate {
  const safeHectares = Math.max(0.5, Math.min(2000, Number.isFinite(hectares) ? hectares : 1));

  const cropAnnualBase: Record<CropId, number> = {
    citrus: 6200,
    avocado: 7800,
    berries: 5400,
    cereals: 3400,
  };

  const soilMultiplier: Record<SoilType, number> = {
    sandy: 1.15,
    loam: 1.0,
    clay: 0.9,
  };

  const spacingByCrop: Record<CropId, number> = {
    citrus: 50,
    avocado: 40,
    berries: 20,
    cereals: 30,
  };

  const linesPerHaByCrop: Record<CropId, number> = {
    citrus: 4000,
    avocado: 4400,
    berries: 6600,
    cereals: 5000,
  };

  const annualM3 = Math.round(cropAnnualBase[crop] * soilMultiplier[soil] * safeHectares);
  const dailyM3 = Math.round((annualM3 / 220) * 10) / 10;
  // Flood/gravity baseline averages ~38% higher consumption than pressure-compensated drip
  const annualSavingsM3 = Math.round(annualM3 * 0.38);

  return {
    dailyM3,
    annualM3,
    annualSavingsM3,
    recommendedLinesPerHa: linesPerHaByCrop[crop],
    emitterSpacingCm: spacingByCrop[crop],
  };
}

export function formatQuoteReference(sequence: number, year = 2026): string {
  const padded = String(Math.max(1, Math.floor(sequence))).padStart(4, '0');
  return `AAK-${year}-${padded}`;
}

export function getCropSeasonProtocol(
  protocols: CropProtocol[],
  cropId: CropId
): CropProtocol {
  const found = protocols.find((protocol) => protocol.id === cropId);
  return found ?? protocols[0];
}
