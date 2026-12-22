import type { CatalogItem, CropProtocol, Language } from '../utils/agriculture';
import heroOrchardImg from '../assets/images/hero_gharb_orchard_1797956040289.jpg';
import dripIrrigationImg from '../assets/images/solution_drip_irrigation_1797956040305.jpg';
import cropNutritionImg from '../assets/images/solution_crop_nutrition_1797956041747.jpg';
import certifiedSeedsImg from '../assets/images/solution_certified_seeds_1797956041061.jpg';
import farmMachineryImg from '../assets/images/solution_farm_machinery_1797956042250.jpg';
import agronomyFieldImg from '../assets/images/kenitra_agronomy_field_1797956049291.jpg';

export const IMAGES = {
  heroOrchard: heroOrchardImg,
  dripIrrigation: dripIrrigationImg,
  cropNutrition: cropNutritionImg,
  certifiedSeeds: certifiedSeedsImg,
  farmMachinery: farmMachineryImg,
  agronomyField: agronomyFieldImg,
} as const;

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'drip-pc-16',
    category: 'irrigation',
    sku: 'IRR-204',
    image: IMAGES.dripIrrigation,
    specBadge: '16 mm · 2.0 L/h · PC-AS',
    priceUnitEn: '400 m coil',
    priceUnitFr: 'Bobine 400 m',
    nameEn: 'Pressure-Compensated Drip Line',
    nameFr: 'Ligne goutte-à-goutte autorégulante',
    summaryEn: 'Anti-siphon emitters engineered for sandy and clay plots across the Gharb plain.',
    summaryFr: 'Goutteurs anti-siphon adaptés aux parcelles sableuses et argileuses du Gharb.',
    descriptionEn:
      'Designed for long lateral runs on citrus and avocado orchards. Maintains uniform discharge between 0.5 and 4.0 bar with silicone diaphragm protection against sediment clogging.',
    descriptionFr:
      'Conçue pour les longues rampes en vergers d’agrumes et d’avocatiers. Maintient un débit uniforme entre 0,5 et 4,0 bars grâce à sa membrane en silicone résistante au colmatage.',
    specs: [
      { labelEn: 'Nominal Diameter', labelFr: 'Diamètre nominal', value: '16 mm / 1.0 mm wall' },
      { labelEn: 'Emitter Flow Rate', labelFr: 'Débit du goutteur', value: '2.0 L/h @ 1.5 bar' },
      { labelEn: 'Spacing Options', labelFr: 'Espacements disponibles', value: '30 / 40 / 50 cm' },
      { labelEn: 'UV Resistance', labelFr: 'Résistance UV', value: '8+ seasons' },
    ],
    availabilityEn: 'In stock · Kénitra depot',
    availabilityFr: 'En stock · Dépôt Kénitra',
  },
  {
    id: 'bio-citrus-npk',
    category: 'nutrition',
    sku: 'NUT-118',
    image: IMAGES.cropNutrition,
    specBadge: 'Liquid NPK · Seaweed & Amino',
    priceUnitEn: '20 L drum',
    priceUnitFr: 'Bidon 20 L',
    nameEn: 'Cold-Pressed Citrus Biostimulant',
    nameFr: 'Biostimulant organique pour agrumes',
    summaryEn: 'Low-salinity liquid nutrition supporting root establishment, flowering, and fruit set.',
    summaryFr: 'Nutrition liquide à faible salinité pour l’enracinement, la floraison et la nouaison.',
    descriptionEn:
      'Formulated for fertigation and foliar application in high-calcium Gharb soils. Combines Ascophyllum nodosum marine extracts with chelated zinc, boron, and manganese.',
    descriptionFr:
      'Formulé pour la fertigation et l’application foliaire sur les sols calcaires du Gharb. Associe des extraits d’algues marines au zinc, bore et manganèse chélatés.',
    specs: [
      { labelEn: 'Organic Matter', labelFr: 'Matière organique', value: '22% w/v' },
      { labelEn: 'Dosage (Fertigation)', labelFr: 'Dose (Fertigation)', value: '4–6 L / ha' },
      { labelEn: 'pH Range', labelFr: 'Plage pH', value: '5.8 – 6.4' },
      { labelEn: 'Compatibility', labelFr: 'Compatibilité', value: 'Tank-mix safe' },
    ],
    availabilityEn: 'In stock · Same-day dispatch',
    availabilityFr: 'En stock · Expédition le jour même',
  },
  {
    id: 'grafted-citrus-saplings',
    category: 'seeds',
    sku: 'PEP-042',
    image: IMAGES.certifiedSeeds,
    specBadge: 'ONSSA Certified · Grafted',
    priceUnitEn: 'Tray / Pallet lot',
    priceUnitFr: 'Lot sur palette',
    nameEn: 'Certified Citrus & Avocado Saplings',
    nameFr: 'Plants certifiés d’agrumes et avocatiers',
    summaryEn: 'Virus-free grafted rootstocks hardened in our screened nursery near Kénitra.',
    summaryFr: 'Porte-greffes assainis et endurcis dans notre pépinière sous filet près de Kénitra.',
    descriptionEn:
      'Produced under insect-proof greenhouse louvers with full phytosanitary traceability. Available varieties include Nadorcott, Maroc Late, Washington Navel, and Hass avocado on clonal rootstock.',
    descriptionFr:
      'Produits sous serre insect-proof avec traçabilité phytosanitaire complète. Variétés disponibles : Nadorcott, Maroc Late, Washington Navel et avocatier Hass sur porte-greffe clonal.',
    specs: [
      { labelEn: 'Certification', labelFr: 'Certification', value: 'ONSSA Lot Tag' },
      { labelEn: 'Age at Delivery', labelFr: 'Âge à la livraison', value: '14–18 months' },
      { labelEn: 'Rootstock Options', labelFr: 'Porte-greffes', value: 'Carrizo / C-35 / Duke 7' },
      { labelEn: 'Minimum Order', labelFr: 'Commande minimale', value: '100 saplings' },
    ],
    availabilityEn: 'Autumn & Spring booking open',
    availabilityFr: 'Réservations automne et printemps',
  },
  {
    id: 'orchard-mist-sprayer',
    category: 'equipment',
    sku: 'EQP-310',
    image: IMAGES.farmMachinery,
    specBadge: '1000 L · Rear Axial Fan',
    priceUnitEn: 'Unit + calibration',
    priceUnitFr: 'Unité + réglage',
    nameEn: 'Compact Orchard Air-Blast Sprayer',
    nameFr: 'Pulvérisateur arboricole compact',
    summaryEn: 'Low-drift stainless manifold built for narrow canopy rows between 3.5 and 5 m.',
    summaryFr: 'Rampe inox anti-dérive adaptée aux interlignes étroits de 3,5 à 5 m.',
    descriptionEn:
      'Features a 1000 L reinforced polyethylene tank, double-row ceramic hollow-cone nozzles, and PTO diaphragm pump calibrated on-site by our Kénitra workshop team.',
    descriptionFr:
      'Équipé d’une cuve de 1000 L en polyéthylène renforcé, de buses céramique à cône creux et d’une pompe à membranes prise de force réglée sur parcelle par notre atelier de Kénitra.',
    specs: [
      { labelEn: 'Tank Capacity', labelFr: 'Capacité cuve', value: '1,000 L' },
      { labelEn: 'Pump Output', labelFr: 'Débit pompe', value: '115 L/min @ 50 bar' },
      { labelEn: 'Tractor Power', labelFr: 'Puissance tracteur', value: '50–75 HP' },
      { labelEn: 'Warranty', labelFr: 'Garantie', value: '24 months parts & service' },
    ],
    availabilityEn: 'Demo unit in Kénitra showroom',
    availabilityFr: 'Unité de démonstration à Kénitra',
  },
  {
    id: 'disc-filter-station',
    category: 'irrigation',
    sku: 'IRR-412',
    specBadge: '3″ Manifold · 120 Mesh',
    priceUnitEn: 'Complete skid',
    priceUnitFr: 'Station complète',
    nameEn: 'Automatic Disc Filtration Head',
    nameFr: 'Station de filtration à disques automatique',
    summaryEn: 'Backflush-ready filtration protecting drip networks from Sebou river silt.',
    summaryFr: 'Filtration à contre-lavage protégeant vos réseaux du limon de l’oued Sebou.',
    descriptionEn:
      'Pre-assembled galvanized manifold with differential pressure controller, air release valves, and bypass gate for continuous orchard operation.',
    descriptionFr:
      'Collecteur galvanisé pré-assemblé avec automate de pression différentielle, ventouses d’air et vanne by-pass pour une irrigation continue.',
    specs: [
      { labelEn: 'Max Flow Rate', labelFr: 'Débit maximal', value: '45 m³/h' },
      { labelEn: 'Filtration Grade', labelFr: 'Finesse de filtration', value: '130 micron / 120 mesh' },
      { labelEn: 'Max Working Pressure', labelFr: 'Pression maximale', value: '8 bar' },
    ],
    availabilityEn: 'In stock · Custom headers 3 days',
    availabilityFr: 'En stock · Collecteurs sur mesure 3 j',
  },
  {
    id: 'soluble-potassium-nitrate',
    category: 'nutrition',
    sku: 'NUT-205',
    specBadge: '13-0-46 · Fully Soluble',
    priceUnitEn: '25 kg bag',
    priceUnitFr: 'Sac 25 kg',
    nameEn: 'Crystalline Potassium Nitrate',
    nameFr: 'Nitrate de potassium cristallin',
    summaryEn: 'Chloride-free potassium source for berry sweetness and citrus sizing.',
    summaryFr: 'Source de potassium sans chlore pour le calibre des agrumes et le taux de sucre.',
    descriptionEn:
      'Dissolves completely in cold irrigation water with zero nozzle residue. Suited to final fruit sizing stages in red berries, citrus, and greenhouse tomatoes.',
    descriptionFr:
      'Se dissout totalement en eau froide sans dépôt dans les goutteurs. Recommandé pendant la phase de grossissement des fruits rouges, agrumes et maraîchage.',
    specs: [
      { labelEn: 'Nitrogen (N-NO3)', labelFr: 'Azote nitrique', value: '13.5%' },
      { labelEn: 'Potassium (K2O)', labelFr: 'Potassium (K2O)', value: '46.2%' },
      { labelEn: 'Chloride Content', labelFr: 'Teneur en chlore', value: '< 0.2%' },
    ],
    availabilityEn: 'In stock · Pallet pricing',
    availabilityFr: 'En stock · Tarif palette',
  },
  {
    id: 'hybrid-wheat-seed',
    category: 'seeds',
    sku: 'SEM-088',
    specBadge: 'R1 Treated · Soft & Durum',
    priceUnitEn: '40 kg sack',
    priceUnitFr: 'Sac 40 kg',
    nameEn: 'Drought-Tolerant Cereal Seeds',
    nameFr: 'Semences céréalières tolérantes au stress hydrique',
    summaryEn: 'High-germination durum and soft wheat lines selected for Gharb rainfed cycles.',
    summaryFr: 'Lignées de blé dur et blé tendre sélectionnées pour les cycles du Gharb.',
    descriptionEn:
      'Certified R1 seed lots cleaned, calibrated, and treated against early-season soil fungi. Verified germination rate above 94% in lab testing prior to bagging.',
    descriptionFr:
      'Lots certifiés R1 triés, calibrés et traités contre les champignons du sol. Taux de germination vérifié supérieur à 94% en laboratoire avant ensachage.',
    specs: [
      { labelEn: 'Germination Rate', labelFr: 'Taux de germination', value: '≥ 94%' },
      { labelEn: 'Sowing Density', labelFr: 'Densité de semis', value: '140–170 kg / ha' },
      { labelEn: 'Purity', labelFr: 'Pureté variétale', value: '99.2%' },
    ],
    availabilityEn: 'In stock · Seasonal reserve',
    availabilityFr: 'En stock · Réserve de campagne',
  },
  {
    id: 'soil-moisture-telemetry',
    category: 'equipment',
    sku: 'EQP-154',
    specBadge: 'Dual-Depth · 30 & 60 cm',
    priceUnitEn: 'Handheld field kit',
    priceUnitFr: 'Mallette terrain',
    nameEn: 'Field Soil Moisture & EC Probe',
    nameFr: 'Sonde portable d’humidité et salinité du sol',
    summaryEn: 'Instant root-zone moisture, temperature, and electrical conductivity checks.',
    summaryFr: 'Contrôle immédiat de l’humidité, température et conductivité dans la zone racinaire.',
    descriptionEn:
      'Stainless dual-rod probe built for daily irrigation scheduling without lab delays. Helps prevent over-watering and salinity buildup in coastal Kénitra soils.',
    descriptionFr:
      'Double tige inox conçue pour piloter l’irrigation au quotidien sans délai de laboratoire. Prévient le sur-arrosage et la salinisation des sols côtiers de Kénitra.',
    specs: [
      { labelEn: 'Measurement Depth', labelFr: 'Profondeur de mesure', value: 'Up to 60 cm' },
      { labelEn: 'EC Range', labelFr: 'Plage EC', value: '0.0 – 19.9 mS/cm' },
      { labelEn: 'Battery Life', labelFr: 'Autonomie', value: '120 hours continuous' },
    ],
    availabilityEn: 'In stock · Calibration included',
    availabilityFr: 'En stock · Étalonnage inclus',
  },
];

export const CROP_PROTOCOLS: CropProtocol[] = [
  {
    id: 'citrus',
    nameEn: 'Citrus',
    nameFr: 'Agrumes',
    zoneEn: 'Sidi Yahya · Sidi Slimane · Kénitra',
    zoneFr: 'Sidi Yahya · Sidi Slimane · Kénitra',
    waterDemandM3HaYear: 6200,
    dripEfficiencyPct: 92,
    peakMonthEn: 'July – August',
    peakMonthFr: 'Juillet – Août',
    recommendedStockEn: 'PC-AS 16 mm drip line + Seaweed Biostimulant + 13-0-46 finishing',
    recommendedStockFr: 'Gaine PC-AS 16 mm + Biostimulant marin + Finition 13-0-46',
    phases: [
      {
        labelEn: 'Pre-bloom & Root Flush',
        labelFr: 'Pré-floraison & enracinement',
        startMonth: 1,
        durationMonths: 2,
        intensity: 'medium',
        noteEn: 'Phosphorus boost and humic conditioning',
        noteFr: 'Apport phosphore et conditionnement humique',
      },
      {
        labelEn: 'Fruit Set & Cell Division',
        labelFr: 'Nouaison & division cellulaire',
        startMonth: 3,
        durationMonths: 2,
        intensity: 'high',
        noteEn: 'Boron, zinc, and steady drip frequency',
        noteFr: 'Bore, zinc et fréquence goutte-à-goutte régulière',
      },
      {
        labelEn: 'Summer Sizing & Heat Care',
        labelFr: 'Grossissement estival',
        startMonth: 5,
        durationMonths: 3,
        intensity: 'high',
        noteEn: 'Split potassium nitrate fertigation',
        noteFr: 'Fertigation fractionnée au nitrate de potassium',
      },
      {
        labelEn: 'Coloring & Harvest',
        labelFr: 'Coloration & récolte',
        startMonth: 9,
        durationMonths: 3,
        intensity: 'low',
        noteEn: 'Reduced water stress monitoring',
        noteFr: 'Suivi modéré du stress hydrique',
      },
    ],
  },
  {
    id: 'avocado',
    nameEn: 'Avocado',
    nameFr: 'Avocatier',
    zoneEn: 'Mnasra Coastal Strip · Kénitra West',
    zoneFr: 'Zone côtière Mnasra · Ouest Kénitra',
    waterDemandM3HaYear: 7800,
    dripEfficiencyPct: 93,
    peakMonthEn: 'June – September',
    peakMonthFr: 'Juin – Septembre',
    recommendedStockEn: 'Double-line micro-drip + EC salinity probe + Calcium-Boron foliar',
    recommendedStockFr: 'Double ligne micro-goutte + Sonde EC + Foliaire calcium-bore',
    phases: [
      {
        labelEn: 'Flowering & Pollination',
        labelFr: 'Floraison & pollinisation',
        startMonth: 2,
        durationMonths: 2,
        intensity: 'medium',
        noteEn: 'Avoid high-EC irrigation during bloom',
        noteFr: 'Éviter la salinité excessive pendant la fleur',
      },
      {
        labelEn: 'Early Fruit Drop Guard',
        labelFr: 'Soutien jeune fruit',
        startMonth: 4,
        durationMonths: 2,
        intensity: 'high',
        noteEn: 'Short pulsed daily irrigation cycles',
        noteFr: 'Cycles quotidiens courts et fractionnés',
      },
      {
        labelEn: 'Oil Accumulation',
        labelFr: 'Accumulation d’huile',
        startMonth: 6,
        durationMonths: 4,
        intensity: 'high',
        noteEn: 'Consistent root-zone moisture at 30 cm',
        noteFr: 'Humidité constante à 30 cm de profondeur',
      },
      {
        labelEn: 'Harvest & Pruning',
        labelFr: 'Récolte & taille',
        startMonth: 10,
        durationMonths: 2,
        intensity: 'low',
        noteEn: 'Post-harvest organic matter recovery',
        noteFr: 'Reconstitution organique post-récolte',
      },
    ],
  },
  {
    id: 'berries',
    nameEn: 'Red Berries',
    nameFr: 'Fruits rouges',
    zoneEn: 'Moulay Bousselham · Larache Axis',
    zoneFr: 'Moulay Bousselham · Axe Larache',
    waterDemandM3HaYear: 5400,
    dripEfficiencyPct: 95,
    peakMonthEn: 'March – May',
    peakMonthFr: 'Mars – Mai',
    recommendedStockEn: '20 cm drip tape + Disc filtration head + 13-0-46 soluble',
    recommendedStockFr: 'Gaine 20 cm + Station filtration à disques + 13-0-46 soluble',
    phases: [
      {
        labelEn: 'Transplant & Root Anchor',
        labelFr: 'Plantation & reprise',
        startMonth: 8,
        durationMonths: 2,
        intensity: 'medium',
        noteEn: 'Biostimulant drench with low pressure',
        noteFr: 'Apport biostimulant à basse pression',
      },
      {
        labelEn: 'Vegetative Tunnel Growth',
        labelFr: 'Croissance sous tunnel',
        startMonth: 10,
        durationMonths: 2,
        intensity: 'medium',
        noteEn: 'Balanced NPK and EC control under plastic',
        noteFr: 'NPK équilibré et suivi EC sous abri',
      },
      {
        labelEn: 'Peak Export Harvest',
        labelFr: 'Pic de récolte export',
        startMonth: 1,
        durationMonths: 4,
        intensity: 'high',
        noteEn: 'Daily calcium & potassium pulses for firmness',
        noteFr: 'Calcium et potassium quotidiens pour la fermeté',
      },
      {
        labelEn: 'Soil Solarization Prep',
        labelFr: 'Préparation & solarisation',
        startMonth: 5,
        durationMonths: 2,
        intensity: 'low',
        noteEn: 'Line flushing and bed sanitation',
        noteFr: 'Purge des lignes et assainissement des planches',
      },
    ],
  },
  {
    id: 'cereals',
    nameEn: 'Cereals',
    nameFr: 'Céréales',
    zoneEn: 'Souk El Arbaa · Central Gharb',
    zoneFr: 'Souk El Arbaa · Centre Gharb',
    waterDemandM3HaYear: 3400,
    dripEfficiencyPct: 86,
    peakMonthEn: 'March – April',
    peakMonthFr: 'Mars – Avril',
    recommendedStockEn: 'Certified R1 Wheat Seed + Supplemental Spray Kit',
    recommendedStockFr: 'Semences R1 certifiées + Kit de pulvérisation',
    phases: [
      {
        labelEn: 'Seedbed & Sowing',
        labelFr: 'Préparation & semis',
        startMonth: 9,
        durationMonths: 2,
        intensity: 'medium',
        noteEn: 'Calibrated R1 sowing before autumn rains',
        noteFr: 'Semis R1 calibré avant les pluies d’automne',
      },
      {
        labelEn: 'Tillering & Nitrogen Split',
        labelFr: 'Tallage & fractionnement azote',
        startMonth: 11,
        durationMonths: 2,
        intensity: 'medium',
        noteEn: 'Early weed and foliar disease protection',
        noteFr: 'Désherbage précoce et protection fongique',
      },
      {
        labelEn: 'Heading & Grain Fill',
        labelFr: 'Épiaison & remplissage',
        startMonth: 2,
        durationMonths: 3,
        intensity: 'high',
        noteEn: 'Supplemental irrigation during dry spells',
        noteFr: 'Irrigation d’appoint en cas de déficit hydrique',
      },
      {
        labelEn: 'Dry-Down & Combine',
        labelFr: 'Maturation & moisson',
        startMonth: 5,
        durationMonths: 1,
        intensity: 'low',
        noteEn: 'Moisture check prior to harvest storage',
        noteFr: 'Contrôle humidité avant stockage',
      },
    ],
  },
];

export const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const MONTHS_FR = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

export const CASE_STUDIES = [
  {
    id: 'mnasra-citrus',
    titleEn: '42 ha Citrus Estate Retrofit',
    titleFr: 'Reconversion verger agrumes 42 ha',
    locationEn: 'Mnasra, Kénitra',
    locationFr: 'Mnasra, Kénitra',
    metricEn: '−38% water',
    metricFr: '−38% eau',
    subMetricEn: 'in the first 12 months',
    subMetricFr: 'dès les 12 premiers mois',
    summaryEn:
      'Replaced aging furrow channels with dual-line PC-AS drip networks and automated 3-inch disc filtration, lifting export-grade packout by 19%.',
    summaryFr:
      'Remplacement de l’irrigation gravitaire par double rampe autorégulante PC-AS et filtration automatique 3 pouces, augmentant le taux export de 19%.',
  },
  {
    id: 'moulay-berries',
    titleEn: '18 ha Red Berry Tunnel Complex',
    titleFr: 'Complexe fruits rouges 18 ha',
    locationEn: 'Moulay Bousselham Axis',
    locationFr: 'Axe Moulay Bousselham',
    metricEn: '+24% yield',
    metricFr: '+24% rendement',
    subMetricEn: 'across 2025 export campaign',
    subMetricFr: 'sur la campagne export 2025',
    summaryEn:
      'Combined daily EC monitoring with chloride-free potassium nitrate dosing to maintain fruit firmness across peak spring shipments.',
    summaryFr:
      'Association d’un suivi EC quotidien et d’apports en nitrate de potassium sans chlore pour garantir la fermeté des lots export.',
  },
  {
    id: 'sidi-yahya-avocado',
    titleEn: '26 ha Young Avocado Establishment',
    titleFr: 'Implantation avocatiers 26 ha',
    locationEn: 'Sidi Yahya El Gharb',
    locationFr: 'Sidi Yahya El Gharb',
    metricEn: '97% survival',
    metricFr: '97% reprise',
    subMetricEn: 'ONSSA grafted Hass saplings',
    subMetricFr: 'plants Hass greffés ONSSA',
    summaryEn:
      'Delivered hardened clonal rootstocks paired with first-year pulsed irrigation scheduling and biostimulant root drenches.',
    summaryFr:
      'Livraison de porte-greffes clonaux endurcis accompagnée d’un programme d’irrigation fractionnée et de biostimulants racinaires.',
  },
];

export const COPY: Record<
  Language,
  {
    nav: {
      solutions: string;
      catalog: string;
      gharb: string;
      results: string;
      contact: string;
      cta: string;
    };
    hero: {
      location: string;
      headline: string;
      subhead: string;
      primaryCta: string;
      secondaryCta: string;
      stats: Array<{ value: number; suffix: string; label: string; context: string }>;
    };
    capabilities: {
      kicker: string;
      heading: string;
      subheading: string;
      items: Array<{ num: string; title: string; body: string; metric: string }>;
    };
    catalog: {
      kicker: string;
      heading: string;
      subheading: string;
      searchPlaceholder: string;
      filters: Array<{ id: 'all' | 'irrigation' | 'nutrition' | 'seeds' | 'equipment'; label: string }>;
      viewSpecs: string;
      addToQuote: string;
      addedToQuote: string;
      emptyTitle: string;
      emptyBody: string;
      clearFilters: string;
      resultsCount: (n: number) => string;
    };
    gharb: {
      kicker: string;
      heading: string;
      subheading: string;
      waterLabel: string;
      efficiencyLabel: string;
      peakLabel: string;
      bundleLabel: string;
      intensityLegend: { low: string; medium: string; high: string };
      estimatorTitle: string;
      estimatorSub: string;
      cropField: string;
      hectaresField: string;
      soilField: string;
      soils: { sandy: string; loam: string; clay: string };
      estDaily: string;
      estAnnual: string;
      estSavings: string;
      estLines: string;
      estApplyBtn: string;
    };
    results: {
      kicker: string;
      heading: string;
      fieldCaptionTitle: string;
      fieldCaptionBody: string;
      testimonialQuote: string;
      testimonialName: string;
      testimonialRole: string;
    };
    contact: {
      kicker: string;
      heading: string;
      subheading: string;
      selectedLabel: string;
      noSelected: string;
      removeItem: string;
      fullName: string;
      fullNamePlaceholder: string;
      contactField: string;
      contactPlaceholder: string;
      municipality: string;
      hectares: string;
      primaryCrop: string;
      notes: string;
      notesPlaceholder: string;
      submitBtn: string;
      successTitle: string;
      successBody: (ref: string) => string;
      newRequestBtn: string;
      recentTitle: string;
      addressLabel: string;
      hoursLabel: string;
      hoursValue: string;
      phoneLabel: string;
    };
    modal: {
      close: string;
      specsHeading: string;
      availability: string;
      addBtn: string;
      addedBtn: string;
    };
    footer: {
      tagline: string;
      location: string;
      copyright: string;
    };
  }
> = {
  en: {
    nav: {
      solutions: 'Solutions',
      catalog: 'Catalog',
      gharb: 'Gharb Plain',
      results: 'Results',
      contact: 'Contact',
      cta: 'Request Quote',
    },
    hero: {
      location: 'Kénitra · Gharb Agricultural Plain, Morocco',
      headline: 'Irrigation, nursery stock, and crop inputs built for the Gharb.',
      subhead:
        'We equip citrus estates, berry tunnels, and family farms around Kénitra with pressure-compensated drip networks, ONSSA-certified saplings, and same-day agronomy supply.',
      primaryCta: 'Browse Catalog',
      secondaryCta: 'Book Field Assessment',
      stats: [
        { value: 1450, suffix: '+', label: 'Hectares equipped', context: 'Kénitra & Sidi Slimane' },
        { value: 38, suffix: '%', label: 'Average water saved', context: 'vs. furrow irrigation' },
        { value: 24, suffix: 'h', label: 'Gharb delivery window', context: 'from our Kénitra depot' },
        { value: 14, suffix: ' yrs', label: 'Operating locally', context: 'Serving growers since 2012' },
      ],
    },
    capabilities: {
      kicker: 'Core Divisions',
      heading: 'Four field disciplines under one Kénitra depot.',
      subheading:
        'From hydraulic head design to harvest-stage potassium fertigation, every product is stocked locally and backed by agronomists who walk your plots.',
      items: [
        {
          num: '01.',
          title: 'Drip Irrigation & Filtration',
          body: 'Custom-sized manifolds, automatic disc heads, and anti-siphon PC drip lines engineered for Sebou river silt and uneven coastal plots.',
          metric: 'Up to 95% application uniformity',
        },
        {
          num: '02.',
          title: 'Crop Nutrition & Biostimulants',
          body: 'Low-salinity soluble NPK, chelated micronutrients, and marine extracts calibrated to high-pH calcareous Gharb soils.',
          metric: 'Zero-residue cold-water solubility',
        },
        {
          num: '03.',
          title: 'Certified Nursery & Seeds',
          body: 'Insect-screened grafted citrus and Hass avocado saplings alongside high-germination R1 wheat seeds with full lot traceability.',
          metric: 'ONSSA inspected batches',
        },
        {
          num: '04.',
          title: 'Orchard Machinery & Diagnostics',
          body: 'Compact axial sprayers, spare ceramic nozzles, and handheld EC/moisture probes calibrated directly at your farm gate.',
          metric: '24-month workshop support',
        },
      ],
    },
    catalog: {
      kicker: 'Supply Catalog',
      heading: 'Stocked products ready for Gharb delivery.',
      subheading: 'Filter by division or search by SKU and crop need. Add items directly to build an itemized quote request.',
      searchPlaceholder: 'Search SKU, crop, or product...',
      filters: [
        { id: 'all', label: 'All Supplies' },
        { id: 'irrigation', label: 'Irrigation' },
        { id: 'nutrition', label: 'Nutrition' },
        { id: 'seeds', label: 'Seeds & Nursery' },
        { id: 'equipment', label: 'Equipment' },
      ],
      viewSpecs: 'View specs',
      addToQuote: 'Add to quote',
      addedToQuote: 'In quote',
      emptyTitle: 'No matching supplies found',
      emptyBody: 'Try clearing your search term or switching back to All Supplies.',
      clearFilters: 'Reset filters',
      resultsCount: (n) => `${n} ${n === 1 ? 'item' : 'items'} available`,
    },
    gharb: {
      kicker: 'Gharb Plain Agronomy',
      heading: 'Seasonal protocols and water sizing.',
      subheading: 'Explore annual irrigation and nutrition windows for our four primary regional crops, then calculate an initial drip demand estimate for your plot.',
      waterLabel: 'Annual demand',
      efficiencyLabel: 'Drip efficiency',
      peakLabel: 'Peak window',
      bundleLabel: 'Recommended stack',
      intensityLegend: { low: 'Low demand', medium: 'Moderate', high: 'Peak irrigation' },
      estimatorTitle: 'Plot Water Estimator',
      estimatorSub: 'Preliminary sizing for pressure-compensated drip conversion.',
      cropField: 'Crop type',
      hectaresField: 'Surface (ha)',
      soilField: 'Soil texture',
      soils: { sandy: 'Sandy', loam: 'Loam', clay: 'Clay' },
      estDaily: 'Peak daily flow',
      estAnnual: 'Estimated annual use',
      estSavings: 'Projected annual saving',
      estLines: 'Drip line length',
      estApplyBtn: 'Send estimate to quote form',
    },
    results: {
      kicker: 'Proven in the Field',
      heading: 'Measured outcomes across local estates.',
      fieldCaptionTitle: 'Root-zone audits, not guesswork.',
      fieldCaptionBody:
        'Our field technicians visit plots around Mnasra, Sidi Yahya, and Souk El Arbaa to verify emitter flow, soil salinity, and leaf balance before recommending any input program.',
      testimonialQuote:
        'Switching our 42 hectares near Mnasra to Adam Agricole’s pressure-compensated drip lines cut pumping hours significantly while keeping our late-season navel sizing steady through July heat.',
      testimonialName: 'Abderrahim Tazi',
      testimonialRole: 'Managing Director, Domaine des Trois Orangers — Kénitra',
    },
    contact: {
      kicker: 'Kénitra Depot & Quotes',
      heading: 'Request an itemized quote or plot visit.',
      subheading: 'Share your surface area and crop schedule. Our commercial desk replies within one business day with pallet pricing and delivery scheduling.',
      selectedLabel: 'Items attached to this quote',
      noSelected: 'No catalog items selected yet. You can still submit a general inquiry below.',
      removeItem: 'Remove',
      fullName: 'Full name',
      fullNamePlaceholder: 'e.g. Karim Benali',
      contactField: 'Phone or email',
      contactPlaceholder: '+212 6 00 00 00 00 or name@farm.ma',
      municipality: 'Commune / Zone',
      hectares: 'Farm surface (hectares)',
      primaryCrop: 'Primary crop',
      notes: 'Project details (optional)',
      notesPlaceholder: 'Water source, well depth, preferred delivery date...',
      submitBtn: 'Submit Quote Request',
      successTitle: 'Quote request received',
      successBody: (ref) =>
        `Your inquiry has been logged locally under reference ${ref}. Our Kénitra team will follow up with availability and delivery timing.`,
      newRequestBtn: 'Submit another inquiry',
      recentTitle: 'Saved requests on this device',
      addressLabel: 'Depot Address',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Mon – Sat · 08:00 – 18:30',
      phoneLabel: 'Commercial Desk',
    },
    modal: {
      close: 'Close dialog',
      specsHeading: 'Technical Specifications',
      availability: 'Stock status',
      addBtn: 'Add to Quote',
      addedBtn: 'Added to Quote',
    },
    footer: {
      tagline: 'Precision irrigation, certified nursery stock, and agricultural supplies for Kénitra and the Gharb plain.',
      location: 'Zone Industrielle Bir Rami Est, Route de Sidi Yahya, Kénitra 14000, Morocco',
      copyright: '© 2026 Adam Agricole Kenitra. All rights reserved.',
    },
  },
  fr: {
    nav: {
      solutions: 'Solutions',
      catalog: 'Catalogue',
      gharb: 'Plaine du Gharb',
      results: 'Résultats',
      contact: 'Contact',
      cta: 'Demander un devis',
    },
    hero: {
      location: 'Kénitra · Plaine agricole du Gharb, Maroc',
      headline: 'Irrigation, plants certifiés et intrants conçus pour le Gharb.',
      subhead:
        'Nous équipons les vergers d’agrumes, serres de fruits rouges et exploitations autour de Kénitra avec des réseaux goutte-à-goutte autorégulants, des plants certifiés ONSSA et une livraison rapide.',
      primaryCta: 'Voir le catalogue',
      secondaryCta: 'Planifier une visite',
      stats: [
        { value: 1450, suffix: '+', label: 'Hectares équipés', context: 'Kénitra & Sidi Slimane' },
        { value: 38, suffix: '%', label: 'Économie d’eau moyenne', context: 'vs. irrigation gravitaire' },
        { value: 24, suffix: 'h', label: 'Délai de livraison', context: 'depuis notre dépôt de Kénitra' },
        { value: 14, suffix: ' ans', label: 'Présence régionale', context: 'Au service des agriculteurs depuis 2012' },
      ],
    },
    capabilities: {
      kicker: 'Pôles d’expertise',
      heading: 'Quatre métiers agricoles réunis à Kénitra.',
      subheading:
        'Du dimensionnement de la tête hydraulique jusqu’à la fertigation potassique de finition, chaque solution est stockée localement et suivie sur le terrain.',
      items: [
        {
          num: '01.',
          title: 'Irrigation & Filtration',
          body: 'Collecteurs galvanisés sur mesure, stations à disques automatiques et gaines autorégulantes anti-siphon adaptées au limon du Sebou.',
          metric: 'Jusqu’à 95% d’uniformité',
        },
        {
          num: '02.',
          title: 'Nutrition & Biostimulants',
          body: 'Engrais solubles NPK à faible salinité, oligo-éléments chélatés et extraits marins calibrés pour les sols calcaires du Gharb.',
          metric: 'Solubilité totale à froid',
        },
        {
          num: '03.',
          title: 'Pépinière & Semences',
          body: 'Plants greffés d’agrumes et d’avocatiers Hass sous filet insect-proof, et semences céréalières R1 certifiées à haute germination.',
          metric: 'Lots contrôlés ONSSA',
        },
        {
          num: '04.',
          title: 'Matériel & Diagnostic',
          body: 'Pulvérisateurs compacts, buses céramique de rechange et sondes portables EC/humidité réglés directement sur votre exploitation.',
          metric: 'Suivi atelier 24 mois',
        },
      ],
    },
    catalog: {
      kicker: 'Catalogue fournitures',
      heading: 'Références en stock prêtes à être livrées.',
      subheading: 'Filtrez par pôle ou recherchez une référence. Ajoutez vos articles pour composer une demande de devis détaillée.',
      searchPlaceholder: 'Rechercher référence, culture ou produit...',
      filters: [
        { id: 'all', label: 'Tout le catalogue' },
        { id: 'irrigation', label: 'Irrigation' },
        { id: 'nutrition', label: 'Nutrition' },
        { id: 'seeds', label: 'Semences & Plants' },
        { id: 'equipment', label: 'Matériel' },
      ],
      viewSpecs: 'Voir fiche',
      addToQuote: 'Ajouter au devis',
      addedToQuote: 'Ajouté',
      emptyTitle: 'Aucun article correspondant',
      emptyBody: 'Modifiez votre recherche ou revenez à Tout le catalogue.',
      clearFilters: 'Réinitialiser',
      resultsCount: (n) => `${n} ${n > 1 ? 'références disponibles' : 'référence disponible'}`,
    },
    gharb: {
      kicker: 'Agronomie du Gharb',
      heading: 'Calendriers culturaux et estimation d’eau.',
      subheading: 'Consultez les besoins saisonniers des quatre cultures phares de la région et simulez la consommation de votre parcelle en goutte-à-goutte.',
      waterLabel: 'Besoin annuel',
      efficiencyLabel: 'Efficience',
      peakLabel: 'Période de pointe',
      bundleLabel: 'Pack recommandé',
      intensityLegend: { low: 'Faible', medium: 'Modéré', high: 'Pointe' },
      estimatorTitle: 'Estimateur hydrique parcellaire',
      estimatorSub: 'Pré-dimensionnement pour conversion goutte-à-goutte.',
      cropField: 'Culture',
      hectaresField: 'Superficie (ha)',
      soilField: 'Texture du sol',
      soils: { sandy: 'Sableux', loam: 'Limoneux', clay: 'Argileux' },
      estDaily: 'Débit journalier de pointe',
      estAnnual: 'Consommation annuelle',
      estSavings: 'Économie estimée',
      estLines: 'Longueur de gaine',
      estApplyBtn: 'Transférer vers le devis',
    },
    results: {
      kicker: 'Résultats terrain',
      heading: 'Performances mesurées sur des exploitations locales.',
      fieldCaptionTitle: 'Des diagnostics racinaires, pas des suppositions.',
      fieldCaptionBody:
        'Nos techniciens se déplacent autour de Mnasra, Sidi Yahya et Souk El Arbaa pour contrôler les débits, la salinité et l’équilibre foliaire avant chaque programme.',
      testimonialQuote:
        'Le passage de nos 42 hectares près de Mnasra vers les lignes autorégulantes d’Adam Agricole a nettement réduit les heures de pompage tout en préservant le calibre des agrumes en plein été.',
      testimonialName: 'Abderrahim Tazi',
      testimonialRole: 'Directeur Général, Domaine des Trois Orangers — Kénitra',
    },
    contact: {
      kicker: 'Dépôt Kénitra & Devis',
      heading: 'Demandez un devis détaillé ou une visite technique.',
      subheading: 'Indiquez votre superficie et vos cultures. Notre équipe commerciale vous répond sous 24 heures ouvrées avec tarifs palette et délais.',
      selectedLabel: 'Articles joints à ce devis',
      noSelected: 'Aucun article sélectionné pour le moment. Vous pouvez envoyer une demande générale ci-dessous.',
      removeItem: 'Retirer',
      fullName: 'Nom complet',
      fullNamePlaceholder: 'ex. Karim Benali',
      contactField: 'Téléphone ou e-mail',
      contactPlaceholder: '+212 6 00 00 00 00 ou nom@domaine.ma',
      municipality: 'Commune / Zone',
      hectares: 'Superficie (hectares)',
      primaryCrop: 'Culture principale',
      notes: 'Précisions projet (optionnel)',
      notesPlaceholder: 'Source d’eau, profondeur forage, date souhaitée...',
      submitBtn: 'Envoyer la demande de devis',
      successTitle: 'Demande de devis enregistrée',
      successBody: (ref) =>
        `Votre demande est enregistrée sous la référence ${ref}. Notre agence de Kénitra vous contactera avec la disponibilité et le planning de livraison.`,
      newRequestBtn: 'Nouvelle demande',
      recentTitle: 'Demandes enregistrées sur cet appareil',
      addressLabel: 'Adresse du dépôt',
      hoursLabel: 'Horaires d’ouverture',
      hoursValue: 'Lun – Sam · 08:00 – 18:30',
      phoneLabel: 'Service commercial',
    },
    modal: {
      close: 'Fermer la fenêtre',
      specsHeading: 'Caractéristiques techniques',
      availability: 'Disponibilité',
      addBtn: 'Ajouter au devis',
      addedBtn: 'Ajouté au devis',
    },
    footer: {
      tagline: 'Irrigation de précision, plants certifiés et fournitures agricoles pour Kénitra et la plaine du Gharb.',
      location: 'Zone Industrielle Bir Rami Est, Route de Sidi Yahya, Kénitra 14000, Maroc',
      copyright: '© 2026 Adam Agricole Kenitra. Tous droits réservés.',
    },
  },
};
