/**
 * Aurelia Jewels — Single-Source-of-Truth Showroom Data Schema & Generator
 *
 * NOTE: All extended inventory entries, weights, prices, purity specs, and
 * reference codes in this file are clearly marked DEMO DATA placeholders for
 * storefront demonstration. Replace entries or image URLs here when live
 * SKU inventory is connected—every category, collection, search, filter,
 * wishlist, and cart view reads directly from this single structure.
 */

export type JewelleryCategoryId =
  | 'necklace'
  | 'bangles'
  | 'earrings'
  | 'rings'
  | 'mangalsutra'
  | 'chains'
  | 'anklets'
  | 'bracelets'
  | 'traditional'
  | 'sets';

export type MainCollectionId =
  | 'gold-jewellery'
  | 'silver-jewellery'
  | 'diamond-jewellery'
  | 'platinum-jewellery'
  | 'bridal-collection'
  | 'mens-jewellery'
  | 'kids-jewellery'
  | 'daily-wear'
  | 'new-arrivals'
  | 'best-sellers';

export type MaterialType = 'Gold' | 'Silver' | 'Diamond' | 'Platinum';

export type MetalPurity =
  | '22K Gold'
  | '18K Gold'
  | '14K Gold'
  | '925 Sterling Silver'
  | '950 Platinum';

export type LegacyCategoryId =
  | 'all'
  | 'wedding'
  | 'bridal'
  | 'groom'
  | 'gold'
  | 'diamond'
  | 'silver'
  | 'saved';

export interface JewelleryCategoryMeta {
  id: JewelleryCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
  heroImage: string;
  heroPosition: string;
  subcategories: string[];
}

export interface MainCollectionMeta {
  id: MainCollectionId;
  label: string;
  eyebrow: string;
  description: string;
  heroImage: string;
  heroPosition: string;
  accent: string;
}

export interface ShowroomImageRef {
  src: string;
  position: string;
  scale?: number;
  /** Subtle CSS filter tone variation for visual differentiation across demo SKUs */
  filter?: string;
}

export interface PriceRangeOption {
  id: string;
  label: string;
  min: number;
  max: number | null;
}

export const STUDIO_MEDIA = {
  raniHaar: '/src/assets/images/new_muse_bridal_queen_1798173262436.jpg',
  bridalModelEmerald: '/src/assets/images/new_muse_emerald_princess_1798173261226.jpg',
  bridalModelIvory: '/src/assets/images/new_muse_golden_queen_1798173234099.jpg',
  bridalModelRed: '/src/assets/images/new_muse_bridal_dupatta_1798173264436.jpg',
  kundanChokerFlatlay: '/src/assets/images/bridal_kundan_choker_flatlay_1798171395223.jpg',
  raniHaarFlatlay: '/src/assets/images/gold_rani_haar_flatlay_1798171395763.jpg',
  bridalSetBust: '/src/assets/images/bridal_gold_set_bust_1798171396622.jpg',
  templeNecklace: '/src/assets/images/gold_temple_necklace_1798168161214.jpg',
  solitaireHalo: '/src/assets/images/diamond_solitaire_halo_1798168161850.jpg',
  chandbali: '/src/assets/images/bridal_kundan_chandbali_1798168162738.jpg',
  emeraldParure: '/src/assets/images/emerald_diamond_parure_1798168161459.jpg',
  silverCollection: '/src/assets/images/silver_heirloom_collection_1798168162513.jpg',
  bridalBangles: '/src/assets/images/bridal_gold_bangles_stack_1798169101739.jpg',
  mangalsutraModern: '/src/assets/images/gold_mangalsutra_modern_1798169100093.jpg',
  groomKadaRing: '/src/assets/images/groom_gold_kada_ring_1798169098022.jpg',
  groomKanthaKalgi: '/src/assets/images/groom_royal_kantha_kalgi_1798169097734.jpg',
  weddingCoupleSuite: '/src/assets/images/wedding_couple_suite_1798169101762.jpg',
  silverPayal: '/src/assets/images/silver_ghungroo_payal_1798170403389.jpg',
  diamondBraceletBangles: '/src/assets/images/diamond_bracelet_bangles_1798170405104.jpg',
  traditionalFlatlay: '/src/assets/images/traditional_maang_tikka_nath_1798170403802.jpg',
  goldChainsPendants: '/src/assets/images/gold_chains_pendants_1798170404320.jpg',
  platinumCoupleRings: '/src/assets/images/platinum_couple_rings_1798170405655.jpg',
  kidsDailyEarrings: '/src/assets/images/kids_daily_gold_earrings_1798170404082.jpg',
} as const;

export const MATERIAL_FILTERS: { id: 'all' | MaterialType; label: string }[] = [
  { id: 'all', label: 'All Materials' },
  { id: 'Gold', label: 'Gold' },
  { id: 'Silver', label: 'Silver' },
  { id: 'Diamond', label: 'Diamond' },
  { id: 'Platinum', label: 'Platinum' },
];

export const PRICE_RANGES: PriceRangeOption[] = [
  { id: 'all', label: 'All Prices', min: 0, max: null },
  { id: 'under-15k', label: 'Under ₹15,000', min: 0, max: 15000 },
  { id: '15k-50k', label: '₹15,000 – ₹50,000', min: 15000, max: 50000 },
  { id: '50k-150k', label: '₹50,000 – ₹1,50,000', min: 50000, max: 150000 },
  { id: '150k-500k', label: '₹1.5L – ₹5L', min: 150000, max: 500000 },
  { id: 'above-500k', label: 'Above ₹5,00,000', min: 500000, max: null },
];

export const JEWELLERY_CATEGORIES: JewelleryCategoryMeta[] = [
  {
    id: 'necklace',
    label: 'Necklace',
    shortLabel: 'Necklace',
    tagline: 'Chokers, rani haars, temple pieces, long haars & pendant necklaces',
    heroImage: STUDIO_MEDIA.templeNecklace,
    heroPosition: 'center center',
    subcategories: [
      'Choker',
      'Rani Haar',
      'Temple Necklace',
      'Long Haar',
      'Bridal Necklace',
      'Pendant Necklace',
    ],
  },
  {
    id: 'bangles',
    label: 'Bangles & Kangan',
    shortLabel: 'Bangles',
    tagline: '22K gold bangles, diamond stacks, heirloom kadas & bridal kangans',
    heroImage: STUDIO_MEDIA.bridalBangles,
    heroPosition: 'center center',
    subcategories: [
      'Gold Bangles',
      'Diamond Bangles',
      'Kada',
      'Bridal Kangan',
      'Antique Bangles',
    ],
  },
  {
    id: 'earrings',
    label: 'Earrings',
    shortLabel: 'Earrings',
    tagline: 'Jhumkas, chandbalis, diamond studs, hoops, balis & drop earrings',
    heroImage: STUDIO_MEDIA.chandbali,
    heroPosition: 'center 42%',
    subcategories: [
      'Jhumka',
      'Chandbali',
      'Studs',
      'Hoops',
      'Bali',
      'Drop Earrings',
    ],
  },
  {
    id: 'rings',
    label: 'Rings',
    shortLabel: 'Rings',
    tagline: 'Gold, diamond, solitaire engagement, couple bands & men’s rings',
    heroImage: STUDIO_MEDIA.platinumCoupleRings,
    heroPosition: 'center center',
    subcategories: [
      'Gold Rings',
      'Diamond Rings',
      'Engagement Rings',
      'Couple Rings',
      "Men's Rings",
    ],
  },
  {
    id: 'mangalsutra',
    label: 'Mangalsutra',
    shortLabel: 'Mangalsutra',
    tagline: 'Traditional vati, solitaire diamond, modern, short & long styles',
    heroImage: STUDIO_MEDIA.mangalsutraModern,
    heroPosition: 'center center',
    subcategories: ['Traditional', 'Diamond', 'Modern', 'Short', 'Long'],
  },
  {
    id: 'chains',
    label: 'Chains & Pendants',
    shortLabel: 'Chains',
    tagline: '22K gold chains, 925 silver chains, diamond & religious pendants',
    heroImage: STUDIO_MEDIA.goldChainsPendants,
    heroPosition: 'center center',
    subcategories: [
      'Gold Chains',
      'Silver Chains',
      'Diamond Pendants',
      'Religious Pendants',
    ],
  },
  {
    id: 'anklets',
    label: 'Anklets & Payal',
    shortLabel: 'Payal',
    tagline: '925 silver payals, gold anklets, ghungroo bells & bridal anklets',
    heroImage: STUDIO_MEDIA.silverPayal,
    heroPosition: 'center center',
    subcategories: [
      'Silver Payal',
      'Gold Anklets',
      'Ghungroo Payal',
      'Bridal Anklets',
    ],
  },
  {
    id: 'bracelets',
    label: 'Bracelets',
    shortLabel: 'Bracelets',
    tagline: 'Tennis diamond, gold link, sterling silver, men’s & couple bracelets',
    heroImage: STUDIO_MEDIA.diamondBraceletBangles,
    heroPosition: 'center center',
    subcategories: [
      'Gold Bracelets',
      'Silver Bracelets',
      'Diamond Bracelets',
      "Men's Bracelets",
      'Couple Bracelets',
    ],
  },
  {
    id: 'traditional',
    label: 'Traditional Jewellery',
    shortLabel: 'Traditional',
    tagline: 'Maang tikka, bridal nath, nose pins, kamarbandh, bajubandh & bichhiya',
    heroImage: STUDIO_MEDIA.traditionalFlatlay,
    heroPosition: 'center center',
    subcategories: [
      'Maang Tikka',
      'Nath',
      'Nose Pins',
      'Kamarbandh',
      'Bajubandh',
      'Bichhiya',
    ],
  },
  {
    id: 'sets',
    label: 'Jewellery Sets',
    shortLabel: 'Sets',
    tagline: 'Complete bridal trousseaus, necklace sets, wedding & party wear sets',
    heroImage: STUDIO_MEDIA.weddingCoupleSuite,
    heroPosition: 'center center',
    subcategories: [
      'Bridal Sets',
      'Necklace Sets',
      'Wedding Sets',
      'Party Wear Sets',
    ],
  },
];

export const MAIN_COLLECTIONS: MainCollectionMeta[] = [
  {
    id: 'gold-jewellery',
    label: 'Gold Jewellery',
    eyebrow: '22K & 18K Classics',
    description: 'Timeless temple haars, mangalsutras, chains, bangles, and everyday gold staples.',
    heroImage: STUDIO_MEDIA.templeNecklace,
    heroPosition: 'center center',
    accent: '#D1AD62',
  },
  {
    id: 'silver-jewellery',
    label: 'Silver Jewellery',
    eyebrow: '925 Sterling Edit',
    description: 'Ghungroo payals, oxidized chains, cuffs, bichhiyas, and contemporary sterling sets.',
    heroImage: STUDIO_MEDIA.silverPayal,
    heroPosition: 'center center',
    accent: '#9CA3AF',
  },
  {
    id: 'diamond-jewellery',
    label: 'Diamond Jewellery',
    eyebrow: 'Brilliance & Craft',
    description: 'Solitaire engagement rings, tennis bracelets, floral studs, and reception parures.',
    heroImage: STUDIO_MEDIA.emeraldParure,
    heroPosition: 'center center',
    accent: '#C9A86A',
  },
  {
    id: 'platinum-jewellery',
    label: 'Platinum Jewellery',
    eyebrow: '950 Pure Rare Metal',
    description: 'Enduring platinum couple bands, solitaire settings, sleek bracelets, and men’s rings.',
    heroImage: STUDIO_MEDIA.platinumCoupleRings,
    heroPosition: 'center center',
    accent: '#A1A1AA',
  },
  {
    id: 'bridal-collection',
    label: 'Bridal Collection',
    eyebrow: 'Wedding Trousseau',
    description: 'Ceremonial rani haars, kundan chokers, kangans, naths, kamarbandhs & full bridal sets.',
    heroImage: STUDIO_MEDIA.bridalModelRed,
    heroPosition: 'center 26%',
    accent: '#B5893C',
  },
  {
    id: 'mens-jewellery',
    label: "Men's Jewellery",
    eyebrow: 'Royal & Modern Groom',
    description: 'Hand-engraved kadas, signet rings, curb chains, sherwani brooches & cuff bracelets.',
    heroImage: STUDIO_MEDIA.groomKadaRing,
    heroPosition: 'center center',
    accent: '#8B7355',
  },
  {
    id: 'kids-jewellery',
    label: 'Kids Jewellery',
    eyebrow: 'Lightweight Keepsakes',
    description: 'Rounded-edge charm bracelets, tiny gold balis, silver payals & blessing pendants.',
    heroImage: STUDIO_MEDIA.kidsDailyEarrings,
    heroPosition: '78% 52%',
    accent: '#D4B47A',
  },
  {
    id: 'daily-wear',
    label: 'Daily Wear Jewellery',
    eyebrow: 'Effortless Grace',
    description: 'Compact short mangalsutras, subtle studs, slim chains, hoops & comfortable rings.',
    heroImage: STUDIO_MEDIA.goldChainsPendants,
    heroPosition: 'center 42%',
    accent: '#C5A059',
  },
  {
    id: 'new-arrivals',
    label: 'New Arrivals',
    eyebrow: 'Latest Atelier Designs',
    description: 'Freshly released seasonal motifs spanning silver, gold, diamond & platinum edits.',
    heroImage: STUDIO_MEDIA.diamondBraceletBangles,
    heroPosition: 'center center',
    accent: '#B89348',
  },
  {
    id: 'best-sellers',
    label: 'Best Sellers',
    eyebrow: 'Most Explored Classics',
    description: 'Signature designs beloved across bridal trousseaus, gifting, and everyday collections.',
    heroImage: STUDIO_MEDIA.chandbali,
    heroPosition: 'center 42%',
    accent: '#D1AD62',
  },
];

/**
 * Curated per-category image pools so adjacent product cards feel visually
 * distinct while always remaining 100% matched to the jewellery type.
 */
const IMAGE_POOLS: Record<JewelleryCategoryId, Record<string, ShowroomImageRef[]>> = {
  necklace: {
    Choker: [
      { src: STUDIO_MEDIA.kundanChokerFlatlay, position: '50% 50%', scale: 1.05 },
      { src: STUDIO_MEDIA.bridalModelIvory, position: '50% 44%', scale: 1.32 },
      { src: STUDIO_MEDIA.weddingCoupleSuite, position: '22% 42%', scale: 1.55 },
      { src: STUDIO_MEDIA.emeraldParure, position: '50% 42%', scale: 1.25 },
    ],
    'Rani Haar': [
      { src: STUDIO_MEDIA.raniHaarFlatlay, position: '50% 54%', scale: 1.06 },
      { src: STUDIO_MEDIA.bridalSetBust, position: '50% 48%', scale: 1.22 },
      { src: STUDIO_MEDIA.groomKanthaKalgi, position: '76% 42%', scale: 1.65 },
      { src: STUDIO_MEDIA.templeNecklace, position: '44% 50%', scale: 1.15, filter: 'brightness(1.04)' },
    ],
    'Temple Necklace': [
      { src: STUDIO_MEDIA.templeNecklace, position: '45% 46%', scale: 1.12 },
      { src: STUDIO_MEDIA.bridalModelEmerald, position: '50% 44%', scale: 1.28 },
      { src: STUDIO_MEDIA.bridalSetBust, position: '50% 38%', scale: 1.32 },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '50% 78%', scale: 1.35 },
    ],
    'Long Haar': [
      { src: STUDIO_MEDIA.raniHaarFlatlay, position: '50% 46%', scale: 1.02 },
      { src: STUDIO_MEDIA.bridalModelEmerald, position: '50% 50%', scale: 1.38 },
      { src: STUDIO_MEDIA.bridalSetBust, position: '50% 54%', scale: 1.18 },
      { src: STUDIO_MEDIA.groomKanthaKalgi, position: '77% 46%', scale: 1.55 },
    ],
    'Bridal Necklace': [
      { src: STUDIO_MEDIA.bridalModelRed, position: '50% 48%', scale: 1.25 },
      { src: STUDIO_MEDIA.bridalModelIvory, position: '50% 46%', scale: 1.22 },
      { src: STUDIO_MEDIA.kundanChokerFlatlay, position: '50% 50%', scale: 1.08, filter: 'contrast(1.05)' },
      { src: STUDIO_MEDIA.emeraldParure, position: '50% 44%', scale: 1.12 },
    ],
    'Pendant Necklace': [
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 72%', scale: 1.55 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 30%', scale: 1.5 },
      { src: STUDIO_MEDIA.silverCollection, position: '68% 48%', scale: 1.55 },
      { src: STUDIO_MEDIA.mangalsutraModern, position: '50% 48%', scale: 1.35 },
    ],
  },
  bangles: {
    'Gold Bangles': [
      { src: STUDIO_MEDIA.bridalBangles, position: '50% 52%', scale: 1.08 },
      { src: STUDIO_MEDIA.bridalBangles, position: '50% 62%', scale: 1.35, filter: 'brightness(1.06)' },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '68% 52%', scale: 1.45 },
      { src: STUDIO_MEDIA.groomKadaRing, position: '24% 48%', scale: 1.55 },
    ],
    'Diamond Bangles': [
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '80% 52%', scale: 1.55 },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '55% 54%', scale: 1.42 },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '38% 52%', scale: 1.25, filter: 'contrast(1.06)' },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '50% 50%', scale: 1.25, filter: 'brightness(1.03)' },
    ],
    Kada: [
      { src: STUDIO_MEDIA.groomKadaRing, position: '22% 45%', scale: 1.55 },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '62% 54%', scale: 1.5 },
      { src: STUDIO_MEDIA.silverCollection, position: '20% 24%', scale: 1.65 },
      { src: STUDIO_MEDIA.bridalBangles, position: '52% 38%', scale: 1.45 },
    ],
    'Bridal Kangan': [
      { src: STUDIO_MEDIA.bridalBangles, position: '50% 42%', scale: 1.12 },
      { src: STUDIO_MEDIA.bridalBangles, position: '46% 58%', scale: 1.42, filter: 'saturate(1.12)' },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '50% 78%', scale: 1.45 },
      { src: STUDIO_MEDIA.bridalBangles, position: '54% 30%', scale: 1.48, filter: 'contrast(1.05)' },
    ],
    'Antique Bangles': [
      { src: STUDIO_MEDIA.bridalBangles, position: '48% 50%', scale: 1.25, filter: 'sepia(0.12) contrast(1.05)' },
      { src: STUDIO_MEDIA.groomKadaRing, position: '24% 44%', scale: 1.45, filter: 'sepia(0.1)' },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '52% 80%', scale: 1.5, filter: 'sepia(0.08)' },
      { src: STUDIO_MEDIA.bridalBangles, position: '52% 66%', scale: 1.38 },
    ],
  },
  earrings: {
    Jhumka: [
      { src: STUDIO_MEDIA.templeNecklace, position: '88% 82%', scale: 2.1 },
      { src: STUDIO_MEDIA.templeNecklace, position: '84% 72%', scale: 1.9, filter: 'brightness(1.06)' },
      { src: STUDIO_MEDIA.chandbali, position: '50% 48%', scale: 1.18 },
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '22% 52%', scale: 1.7 },
    ],
    Chandbali: [
      { src: STUDIO_MEDIA.chandbali, position: '50% 44%', scale: 1.05 },
      { src: STUDIO_MEDIA.chandbali, position: '32% 46%', scale: 1.5 },
      { src: STUDIO_MEDIA.bridalModelIvory, position: '50% 30%', scale: 1.6 },
      { src: STUDIO_MEDIA.chandbali, position: '68% 48%', scale: 1.52, filter: 'saturate(1.08)' },
    ],
    Studs: [
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '46% 52%', scale: 2.2 },
      { src: STUDIO_MEDIA.mangalsutraModern, position: '74% 68%', scale: 2.0 },
      { src: STUDIO_MEDIA.weddingCoupleSuite, position: '56% 72%', scale: 2.3 },
      { src: STUDIO_MEDIA.solitaireHalo, position: '35% 58%', scale: 1.85 },
    ],
    Hoops: [
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '23% 50%', scale: 1.78 },
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '26% 52%', scale: 2.05, filter: 'brightness(1.05)' },
      { src: STUDIO_MEDIA.silverCollection, position: '24% 26%', scale: 1.75 },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '76% 52%', scale: 1.65 },
    ],
    Bali: [
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '22% 52%', scale: 1.65 },
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '25% 48%', scale: 1.95, filter: 'contrast(1.04)' },
      { src: STUDIO_MEDIA.silverCollection, position: '18% 22%', scale: 1.85, filter: 'brightness(1.08)' },
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '20% 54%', scale: 1.88, filter: 'saturate(1.1)' },
    ],
    'Drop Earrings': [
      { src: STUDIO_MEDIA.emeraldParure, position: '78% 60%', scale: 1.85 },
      { src: STUDIO_MEDIA.chandbali, position: '50% 60%', scale: 1.45 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 72%', scale: 1.65 },
      { src: STUDIO_MEDIA.emeraldParure, position: '22% 58%', scale: 1.9, filter: 'brightness(1.05)' },
    ],
  },
  rings: {
    'Gold Rings': [
      { src: STUDIO_MEDIA.groomKadaRing, position: '48% 54%', scale: 1.85 },
      { src: STUDIO_MEDIA.bridalBangles, position: '52% 46%', scale: 1.55 },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '28% 54%', scale: 1.55, filter: 'sepia(0.35) saturate(1.4)' },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 34%', scale: 1.55 },
    ],
    'Diamond Rings': [
      { src: STUDIO_MEDIA.solitaireHalo, position: '80% 48%', scale: 1.75 },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '50% 48%', scale: 1.48 },
      { src: STUDIO_MEDIA.solitaireHalo, position: '26% 58%', scale: 1.52 },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '72% 42%', scale: 1.58 },
    ],
    'Engagement Rings': [
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '74% 40%', scale: 1.62 },
      { src: STUDIO_MEDIA.solitaireHalo, position: '28% 58%', scale: 1.58 },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '56% 48%', scale: 1.25 },
      { src: STUDIO_MEDIA.solitaireHalo, position: '52% 52%', scale: 1.15, filter: 'brightness(1.06)' },
    ],
    'Couple Rings': [
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '42% 52%', scale: 1.12 },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '38% 54%', scale: 1.28, filter: 'contrast(1.05)' },
      { src: STUDIO_MEDIA.solitaireHalo, position: '54% 52%', scale: 1.08 },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '46% 52%', scale: 1.18, filter: 'sepia(0.18) saturate(1.15)' },
    ],
    "Men's Rings": [
      { src: STUDIO_MEDIA.groomKadaRing, position: '49% 54%', scale: 1.9 },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '27% 55%', scale: 1.6 },
      { src: STUDIO_MEDIA.silverCollection, position: '86% 68%', scale: 1.9 },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '28% 52%', scale: 1.45, filter: 'contrast(1.08)' },
    ],
  },
  mangalsutra: {
    Traditional: [
      { src: STUDIO_MEDIA.mangalsutraModern, position: '50% 48%', scale: 1.15 },
      { src: STUDIO_MEDIA.templeNecklace, position: '42% 48%', scale: 1.25 },
      { src: STUDIO_MEDIA.mangalsutraModern, position: '46% 56%', scale: 1.4, filter: 'sepia(0.08)' },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 42%', scale: 1.3 },
    ],
    Diamond: [
      { src: STUDIO_MEDIA.mangalsutraModern, position: '50% 50%', scale: 1.22 },
      { src: STUDIO_MEDIA.mangalsutraModern, position: '44% 58%', scale: 1.65, filter: 'brightness(1.06)' },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 72%', scale: 1.55 },
      { src: STUDIO_MEDIA.emeraldParure, position: '50% 48%', scale: 1.4 },
    ],
    Modern: [
      { src: STUDIO_MEDIA.mangalsutraModern, position: '50% 42%', scale: 1.08, filter: 'contrast(1.04)' },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 52%', scale: 1.25 },
      { src: STUDIO_MEDIA.mangalsutraModern, position: '52% 52%', scale: 1.48 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 68%', scale: 1.45 },
    ],
    Short: [
      { src: STUDIO_MEDIA.mangalsutraModern, position: '48% 54%', scale: 1.35 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 48%', scale: 1.38 },
      { src: STUDIO_MEDIA.mangalsutraModern, position: '50% 46%', scale: 1.12, filter: 'brightness(1.05)' },
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '74% 52%', scale: 1.45 },
    ],
    Long: [
      { src: STUDIO_MEDIA.bridalSetBust, position: '50% 66%', scale: 1.28 },
      { src: STUDIO_MEDIA.mangalsutraModern, position: '50% 45%', scale: 1.02 },
      { src: STUDIO_MEDIA.raniHaarFlatlay, position: '50% 50%', scale: 1.12 },
      { src: STUDIO_MEDIA.templeNecklace, position: '44% 48%', scale: 1.15, filter: 'contrast(1.05)' },
    ],
  },
  chains: {
    'Gold Chains': [
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 46%', scale: 1.22 },
      { src: STUDIO_MEDIA.groomKadaRing, position: '80% 52%', scale: 1.65 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '32% 46%', scale: 1.55 },
      { src: STUDIO_MEDIA.groomKadaRing, position: '74% 48%', scale: 1.42, filter: 'brightness(1.06)' },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '68% 46%', scale: 1.5 },
    ],
    'Silver Chains': [
      { src: STUDIO_MEDIA.silverCollection, position: '86% 68%', scale: 1.65 },
      { src: STUDIO_MEDIA.silverCollection, position: '56% 52%', scale: 1.42 },
      { src: STUDIO_MEDIA.silverPayal, position: '50% 48%', scale: 1.35 },
      { src: STUDIO_MEDIA.silverCollection, position: '74% 62%', scale: 1.72, filter: 'brightness(1.08)' },
      { src: STUDIO_MEDIA.silverCollection, position: '35% 40%', scale: 1.45 },
    ],
    'Diamond Pendants': [
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 72%', scale: 1.68 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 68%', scale: 1.45, filter: 'contrast(1.06)' },
      { src: STUDIO_MEDIA.emeraldParure, position: '50% 56%', scale: 1.85 },
      { src: STUDIO_MEDIA.mangalsutraModern, position: '46% 58%', scale: 1.82 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 74%', scale: 1.9, filter: 'brightness(1.05)' },
    ],
    'Religious Pendants': [
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 28%', scale: 1.68 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 34%', scale: 1.42, filter: 'sepia(0.1)' },
      { src: STUDIO_MEDIA.templeNecklace, position: '42% 62%', scale: 1.75 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 30%', scale: 1.88, filter: 'contrast(1.06)' },
      { src: STUDIO_MEDIA.templeNecklace, position: '45% 58%', scale: 1.55, filter: 'brightness(1.05)' },
    ],
  },
  anklets: {
    'Silver Payal': [
      { src: STUDIO_MEDIA.silverPayal, position: '50% 52%', scale: 1.05 },
      { src: STUDIO_MEDIA.silverPayal, position: '50% 42%', scale: 1.38 },
      { src: STUDIO_MEDIA.silverPayal, position: '30% 58%', scale: 1.45, filter: 'brightness(1.05)' },
      { src: STUDIO_MEDIA.silverCollection, position: '86% 74%', scale: 1.72 },
      { src: STUDIO_MEDIA.silverPayal, position: '70% 56%', scale: 1.42, filter: 'contrast(1.05)' },
    ],
    'Gold Anklets': [
      { src: STUDIO_MEDIA.silverPayal, position: '50% 50%', scale: 1.15, filter: 'sepia(0.82) saturate(1.9) hue-rotate(-8deg)' },
      { src: STUDIO_MEDIA.silverPayal, position: '50% 42%', scale: 1.38, filter: 'sepia(0.75) saturate(1.75) hue-rotate(-6deg)' },
      { src: STUDIO_MEDIA.silverPayal, position: '44% 58%', scale: 1.4, filter: 'sepia(0.78) saturate(1.8) hue-rotate(-8deg)' },
      { src: STUDIO_MEDIA.silverPayal, position: '62% 52%', scale: 1.32, filter: 'sepia(0.85) saturate(1.85) hue-rotate(-10deg)' },
      { src: STUDIO_MEDIA.silverPayal, position: '56% 42%', scale: 1.35, filter: 'sepia(0.8) saturate(1.7) hue-rotate(-8deg)' },
    ],
    'Ghungroo Payal': [
      { src: STUDIO_MEDIA.silverPayal, position: '50% 62%', scale: 1.32 },
      { src: STUDIO_MEDIA.silverPayal, position: '48% 50%', scale: 1.18, filter: 'contrast(1.06)' },
      { src: STUDIO_MEDIA.silverPayal, position: '28% 50%', scale: 1.48 },
      { src: STUDIO_MEDIA.silverPayal, position: '72% 52%', scale: 1.48, filter: 'brightness(1.04)' },
      { src: STUDIO_MEDIA.silverCollection, position: '82% 76%', scale: 1.65 },
    ],
    'Bridal Anklets': [
      { src: STUDIO_MEDIA.silverPayal, position: '50% 50%', scale: 1.02, filter: 'contrast(1.08)' },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '50% 78%', scale: 1.35 },
      { src: STUDIO_MEDIA.silverPayal, position: '50% 66%', scale: 1.42, filter: 'sepia(0.55) saturate(1.5)' },
      { src: STUDIO_MEDIA.silverPayal, position: '50% 44%', scale: 1.28 },
      { src: STUDIO_MEDIA.bridalBangles, position: '50% 52%', scale: 1.35 },
    ],
  },
  bracelets: {
    'Gold Bracelets': [
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '68% 52%', scale: 1.45 },
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '74% 52%', scale: 1.45 },
      { src: STUDIO_MEDIA.groomKadaRing, position: '26% 48%', scale: 1.45 },
      { src: STUDIO_MEDIA.groomKadaRing, position: '76% 52%', scale: 1.5 },
    ],
    'Silver Bracelets': [
      { src: STUDIO_MEDIA.silverCollection, position: '20% 24%', scale: 1.68 },
      { src: STUDIO_MEDIA.silverCollection, position: '24% 30%', scale: 1.45, filter: 'brightness(1.08)' },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '26% 52%', scale: 1.42, filter: 'saturate(0.35)' },
      { src: STUDIO_MEDIA.silverPayal, position: '46% 36%', scale: 1.45 },
    ],
    'Diamond Bracelets': [
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '25% 52%', scale: 1.52 },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '52% 52%', scale: 1.28 },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '78% 52%', scale: 1.52 },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '32% 52%', scale: 1.68, filter: 'contrast(1.06)' },
    ],
    "Men's Bracelets": [
      { src: STUDIO_MEDIA.groomKadaRing, position: '78% 52%', scale: 1.55 },
      { src: STUDIO_MEDIA.groomKadaRing, position: '24% 48%', scale: 1.52 },
      { src: STUDIO_MEDIA.silverCollection, position: '22% 24%', scale: 1.55, filter: 'contrast(1.06)' },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '26% 52%', scale: 1.38, filter: 'contrast(1.05)' },
    ],
    'Couple Bracelets': [
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '50% 52%', scale: 1.05 },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '48% 52%', scale: 1.18, filter: 'brightness(1.04)' },
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '72% 52%', scale: 1.38 },
      { src: STUDIO_MEDIA.silverCollection, position: '30% 34%', scale: 1.35 },
    ],
  },
  traditional: {
    'Maang Tikka': [
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '52% 30%', scale: 1.65 },
      { src: STUDIO_MEDIA.bridalSetBust, position: '50% 18%', scale: 1.85 },
      { src: STUDIO_MEDIA.bridalModelRed, position: '50% 24%', scale: 1.55 },
      { src: STUDIO_MEDIA.weddingCoupleSuite, position: '36% 68%', scale: 1.85 },
    ],
    Nath: [
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '28% 48%', scale: 1.78 },
      { src: STUDIO_MEDIA.bridalModelRed, position: '54% 38%', scale: 1.68 },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '26% 46%', scale: 1.95, filter: 'contrast(1.05)' },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '30% 50%', scale: 1.52, filter: 'saturate(1.08)' },
    ],
    'Nose Pins': [
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '28% 50%', scale: 2.1 },
      { src: STUDIO_MEDIA.kidsDailyEarrings, position: '46% 52%', scale: 2.25 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 72%', scale: 1.9 },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '32% 48%', scale: 1.95, filter: 'brightness(1.06)' },
    ],
    Kamarbandh: [
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '50% 80%', scale: 1.42 },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '48% 76%', scale: 1.22, filter: 'contrast(1.05)' },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '52% 82%', scale: 1.65, filter: 'sepia(0.08)' },
      { src: STUDIO_MEDIA.templeNecklace, position: '44% 52%', scale: 1.3 },
    ],
    Bajubandh: [
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '50% 78%', scale: 1.55 },
      { src: STUDIO_MEDIA.bridalBangles, position: '50% 50%', scale: 1.3 },
      { src: STUDIO_MEDIA.templeNecklace, position: '44% 48%', scale: 1.25, filter: 'sepia(0.08)' },
      { src: STUDIO_MEDIA.groomKanthaKalgi, position: '24% 46%', scale: 1.65 },
    ],
    Bichhiya: [
      { src: STUDIO_MEDIA.silverPayal, position: '48% 56%', scale: 1.48 },
      { src: STUDIO_MEDIA.silverCollection, position: '86% 68%', scale: 1.95 },
      { src: STUDIO_MEDIA.silverPayal, position: '34% 46%', scale: 1.62, filter: 'brightness(1.06)' },
      { src: STUDIO_MEDIA.silverCollection, position: '76% 66%', scale: 1.72 },
    ],
  },
  sets: {
    'Bridal Sets': [
      { src: STUDIO_MEDIA.bridalSetBust, position: '50% 48%', scale: 1.04 },
      { src: STUDIO_MEDIA.bridalModelRed, position: '50% 20%', scale: 1.04 },
      { src: STUDIO_MEDIA.bridalModelEmerald, position: '50% 22%', scale: 1.04 },
      { src: STUDIO_MEDIA.weddingCoupleSuite, position: '26% 44%', scale: 1.35 },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '50% 50%', scale: 1.06 },
    ],
    'Necklace Sets': [
      { src: STUDIO_MEDIA.templeNecklace, position: '48% 48%', scale: 1.05 },
      { src: STUDIO_MEDIA.kundanChokerFlatlay, position: '50% 50%', scale: 1.06 },
      { src: STUDIO_MEDIA.emeraldParure, position: '50% 46%', scale: 1.05 },
      { src: STUDIO_MEDIA.mangalsutraModern, position: '50% 50%', scale: 1.1 },
      { src: STUDIO_MEDIA.raniHaarFlatlay, position: '50% 52%', scale: 1.08 },
    ],
    'Wedding Sets': [
      { src: STUDIO_MEDIA.weddingCoupleSuite, position: '50% 50%', scale: 1.02 },
      { src: STUDIO_MEDIA.bridalSetBust, position: '50% 46%', scale: 1.05 },
      { src: STUDIO_MEDIA.bridalModelIvory, position: '50% 18%', scale: 1.04 },
      { src: STUDIO_MEDIA.groomKanthaKalgi, position: '50% 48%', scale: 1.05 },
      { src: STUDIO_MEDIA.traditionalFlatlay, position: '50% 52%', scale: 1.08, filter: 'contrast(1.04)' },
    ],
    'Party Wear Sets': [
      { src: STUDIO_MEDIA.emeraldParure, position: '50% 44%', scale: 1.1 },
      { src: STUDIO_MEDIA.diamondBraceletBangles, position: '50% 50%', scale: 1.08 },
      { src: STUDIO_MEDIA.silverCollection, position: '56% 52%', scale: 1.12 },
      { src: STUDIO_MEDIA.platinumCoupleRings, position: '50% 48%', scale: 1.12 },
      { src: STUDIO_MEDIA.goldChainsPendants, position: '50% 52%', scale: 1.12 },
    ],
  },
};

const DESIGN_PREFIXES = [
  'Aaravya',
  'Zaveri',
  'Mayura',
  'Rajwadi',
  'Noor',
  'Kavya',
  'Vaishali',
  'Kundanika',
  'Meera',
  'Deccan',
  'Surya',
  'Tara',
  'Padmavati',
  'Sovereign',
  'Aurelia',
  'Riva',
  'Vansh',
  'Ishani',
  'Raghav',
  'Anaya',
  'Devika',
  'Saffron',
  'Lumina',
  'Veda',
];

const FINISH_ADJECTIVES = [
  'Heritage',
  'Royal',
  'Classic',
  'Signature',
  'Minimal',
  'Artisan',
  'Heirloom',
  'Radiant',
  'Sculpted',
  'Graceful',
];

export interface ShowroomProductRecord {
  id: string;
  slug: string;
  name: string;
  /** Legacy compatibility group (all/wedding/bridal/groom/gold/diamond/silver) */
  category: Exclude<LegacyCategoryId, 'all' | 'saved'>;
  isWedding?: boolean;
  /** New 10-category showroom taxonomy */
  jewelleryCategory: JewelleryCategoryId;
  /** Exact subcategory requested by user */
  subcategory: string;
  /** Clear jewellery type label */
  jewelleryType: string;
  /** Material filter bucket */
  material: MaterialType;
  /** Purity label */
  purity: MetalPurity;
  /** Membership across the 10 main collections */
  collections: MainCollectionId[];
  price: number;
  compareAtPrice?: number;
  weightGrams: number;
  metalValue: number;
  stoneValue: number;
  makingCharges: number;
  certification: string;
  huid?: string;
  tag?: 'New Arrival' | 'Best Seller' | 'Heirloom' | 'Wedding Edit';
  popularity: number;
  isDemoData: boolean;
  image: string;
  imageStyle?: {
    position: string;
    scale?: number;
    filter?: string;
  };
  imageSlot: string;
  artDirection: string;
  shortDescription: string;
  story: string;
  specifications: string[];
  variants: string[];
}

function buildDemoPriceBreakup(
  targetPrice: number,
  stoneRatio: number,
  makingRatio: number
) {
  const total = Math.max(1000, Math.round(targetPrice / 100) * 100);
  const subtotalExGst = Math.round(total / 1.03);
  const stoneValue = Math.round(subtotalExGst * stoneRatio);
  const makingCharges = Math.round(subtotalExGst * makingRatio);
  const metalValue = Math.max(0, subtotalExGst - stoneValue - makingCharges);
  return { price: total, metalValue, stoneValue, makingCharges };
}

function pickMaterialAndPurity(
  categoryId: JewelleryCategoryId,
  subcategory: string,
  idx: number
): { material: MaterialType; purity: MetalPurity } {
  const lower = subcategory.toLowerCase();
  if (lower.includes('silver') || lower.includes('payal') || lower === 'bichhiya') {
    if (lower.includes('bridal') && idx % 3 === 2) {
      return { material: 'Gold', purity: '22K Gold' };
    }
    return { material: 'Silver', purity: '925 Sterling Silver' };
  }
  if (lower.includes('gold')) {
    return { material: 'Gold', purity: idx % 4 === 3 ? '18K Gold' : '22K Gold' };
  }
  if (lower.includes('diamond')) {
    return {
      material: idx % 5 === 4 ? 'Platinum' : 'Diamond',
      purity: idx % 5 === 4 ? '950 Platinum' : '18K Gold',
    };
  }
  if (lower.includes('couple') || lower.includes('engagement')) {
    if (idx === 0) return { material: 'Platinum', purity: '950 Platinum' };
    if (idx === 1) return { material: 'Diamond', purity: '18K Gold' };
    if (idx === 2) return { material: 'Gold', purity: '18K Gold' };
    return { material: 'Silver', purity: '925 Sterling Silver' };
  }
  if (lower.includes("men's")) {
    if (idx === 0) return { material: 'Gold', purity: '22K Gold' };
    if (idx === 1) return { material: 'Platinum', purity: '950 Platinum' };
    if (idx === 2) return { material: 'Silver', purity: '925 Sterling Silver' };
    return { material: 'Diamond', purity: '18K Gold' };
  }
  // Balanced cross-material rotation across remaining subcategories
  const rotation: { material: MaterialType; purity: MetalPurity }[] =
    categoryId === 'bangles' || categoryId === 'mangalsutra' || categoryId === 'traditional'
      ? [
          { material: 'Gold', purity: '22K Gold' },
          { material: 'Diamond', purity: '18K Gold' },
          { material: 'Silver', purity: '925 Sterling Silver' },
          { material: 'Gold', purity: '18K Gold' },
        ]
      : [
          { material: 'Gold', purity: '22K Gold' },
          { material: 'Diamond', purity: '18K Gold' },
          { material: 'Silver', purity: '925 Sterling Silver' },
          { material: 'Platinum', purity: '950 Platinum' },
        ];
  return rotation[idx % rotation.length];
}

function estimatePriceAndWeight(
  categoryId: JewelleryCategoryId,
  subcategory: string,
  material: MaterialType,
  idx: number
): { price: number; weightGrams: number; stoneRatio: number; makingRatio: number } {
  const step = 1 + idx * 0.14;
  if (material === 'Silver') {
    const baseMap: Record<JewelleryCategoryId, [number, number]> = {
      necklace: [12500, 38],
      bangles: [9200, 42],
      earrings: [4200, 14],
      rings: [3600, 7],
      mangalsutra: [7800, 18],
      chains: [6400, 22],
      anklets: [8900, 48],
      bracelets: [7200, 24],
      traditional: [5800, 20],
      sets: [18500, 68],
    };
    const [basePrice, baseWt] = baseMap[categoryId];
    return {
      price: Math.round((basePrice * step) / 100) * 100,
      weightGrams: Number((baseWt * (0.88 + idx * 0.1)).toFixed(1)),
      stoneRatio: subcategory.toLowerCase().includes('bridal') ? 0.12 : 0.04,
      makingRatio: 0.34,
    };
  }

  if (material === 'Platinum') {
    const baseMap: Record<JewelleryCategoryId, [number, number]> = {
      necklace: [165000, 24],
      bangles: [148000, 26],
      earrings: [62000, 8.2],
      rings: [54000, 6.4],
      mangalsutra: [92000, 12],
      chains: [78000, 14.5],
      anklets: [84000, 16],
      bracelets: [126000, 18.4],
      traditional: [96000, 15],
      sets: [248000, 36],
    };
    const [basePrice, baseWt] = baseMap[categoryId];
    return {
      price: Math.round((basePrice * step) / 100) * 100,
      weightGrams: Number((baseWt * (0.9 + idx * 0.08)).toFixed(1)),
      stoneRatio: 0.28,
      makingRatio: 0.18,
    };
  }

  if (material === 'Diamond') {
    const baseMap: Record<JewelleryCategoryId, [number, number]> = {
      necklace: [285000, 28],
      bangles: [215000, 24],
      earrings: [68000, 6.5],
      rings: [74000, 4.2],
      mangalsutra: [96000, 11.4],
      chains: [58000, 5.8],
      anklets: [112000, 14.2],
      bracelets: [168000, 12.8],
      traditional: [142000, 18.5],
      sets: [395000, 42],
    };
    const [basePrice, baseWt] = baseMap[categoryId];
    return {
      price: Math.round((basePrice * step) / 100) * 100,
      weightGrams: Number((baseWt * (0.9 + idx * 0.08)).toFixed(1)),
      stoneRatio: 0.56,
      makingRatio: 0.14,
    };
  }

  // Gold
  const baseMap: Record<JewelleryCategoryId, [number, number]> = {
    necklace: [265000, 32],
    bangles: [185000, 28],
    earrings: [48000, 6.8],
    rings: [34000, 4.6],
    mangalsutra: [82000, 11.8],
    chains: [68000, 9.5],
    anklets: [92000, 13.4],
    bracelets: [88000, 12.2],
    traditional: [128000, 19.6],
    sets: [420000, 54],
  };
  const [basePrice, baseWt] = baseMap[categoryId];
  const isBridalSub =
    subcategory.toLowerCase().includes('bridal') ||
    subcategory.toLowerCase().includes('rani') ||
    subcategory.toLowerCase().includes('kamarbandh') ||
    subcategory.toLowerCase().includes('wedding');
  const bridalMult = isBridalSub ? 1.48 : 1;
  return {
    price: Math.round((basePrice * bridalMult * step) / 100) * 100,
    weightGrams: Number((baseWt * bridalMult * (0.9 + idx * 0.08)).toFixed(1)),
    stoneRatio: isBridalSub ? 0.16 : 0.05,
    makingRatio: 0.15,
  };
}

function buildCollections(
  categoryId: JewelleryCategoryId,
  subcategory: string,
  material: MaterialType,
  globalIndex: number
): MainCollectionId[] {
  const cols = new Set<MainCollectionId>();
  const lower = subcategory.toLowerCase();

  if (material === 'Gold') cols.add('gold-jewellery');
  if (material === 'Silver') cols.add('silver-jewellery');
  if (material === 'Diamond') cols.add('diamond-jewellery');
  if (material === 'Platinum') cols.add('platinum-jewellery');

  if (
    lower.includes('bridal') ||
    lower.includes('rani') ||
    lower.includes('kundan') ||
    lower.includes('wedding') ||
    lower.includes('kamarbandh') ||
    lower.includes('nath') ||
    lower.includes('maang tikka') ||
    lower.includes('bajubandh') ||
    lower.includes('bichhiya') ||
    lower.includes('chandbali')
  ) {
    cols.add('bridal-collection');
  }

  if (
    lower.includes("men's") ||
    lower.includes('kada') ||
    lower.includes('couple') ||
    (categoryId === 'chains' && (globalIndex % 4 === 1))
  ) {
    cols.add('mens-jewellery');
  }

  // Dedicated Kids Jewellery curation (lightweight earrings, small bracelets, chains, anklets)
  if (
    (categoryId === 'earrings' && (lower === 'studs' || lower === 'bali' || lower === 'hoops')) ||
    (categoryId === 'anklets' && globalIndex % 3 === 0) ||
    (categoryId === 'bracelets' && material !== 'Diamond' && globalIndex % 3 === 0) ||
    (categoryId === 'chains' && lower.includes('religious') && globalIndex % 2 === 0)
  ) {
    cols.add('kids-jewellery');
  }

  if (
    lower === 'short' ||
    lower === 'modern' ||
    lower === 'studs' ||
    lower === 'hoops' ||
    lower === 'bali' ||
    lower.includes('chains') ||
    lower.includes('nose pins') ||
    (categoryId === 'rings' && !lower.includes('engagement')) ||
    (categoryId === 'bracelets' && globalIndex % 2 === 0)
  ) {
    cols.add('daily-wear');
  }

  if (globalIndex % 4 === 0) cols.add('new-arrivals');
  if (globalIndex % 4 === 1) cols.add('best-sellers');

  return Array.from(cols);
}

/**
 * Deterministically builds 212 distinct, type-matched demo products across
 * all 10 requested jewellery categories and all 52 requested subcategories.
 * Every category contains 20 to 24 unique products.
 */
export function generateExtendedShowroomProducts(): ShowroomProductRecord[] {
  const generated: ShowroomProductRecord[] = [];
  let seq = 16; // continue cleanly after aur-001..aur-015
  let globalIdx = 0;

  for (const cat of JEWELLERY_CATEGORIES) {
    const subcats = cat.subcategories;
    // Target minimum 20–24 products per category
    const perSub = subcats.length === 4 ? 5 : 4;

    subcats.forEach((subcategory, subIdx) => {
      const pool = IMAGE_POOLS[cat.id][subcategory] ?? [
        { src: cat.heroImage, position: cat.heroPosition, scale: 1 },
      ];

      for (let i = 0; i < perSub; i++) {
        const { material, purity } = pickMaterialAndPurity(cat.id, subcategory, i + subIdx);
        const { price, weightGrams, stoneRatio, makingRatio } = estimatePriceAndWeight(
          cat.id,
          subcategory,
          material,
          i
        );
        const breakup = buildDemoPriceBreakup(price, stoneRatio, makingRatio);
        const imgRef = pool[i % pool.length];

        const prefix = DESIGN_PREFIXES[(globalIdx + subIdx * 3) % DESIGN_PREFIXES.length];
        const finish = FINISH_ADJECTIVES[(i * 2 + subIdx) % FINISH_ADJECTIVES.length];
        const subLower = subcategory.toLowerCase();
        const shortPurity =
          purity === '22K Gold'
            ? '22K'
            : purity === '18K Gold'
            ? '18K'
            : purity === '14K Gold'
            ? '14K'
            : purity === '950 Platinum'
            ? '950'
            : '925';
        const matLabel = subLower.includes(material.toLowerCase())
          ? shortPurity
          : material === 'Gold'
          ? `${shortPurity} Gold`
          : material;
        const name = `${prefix} ${finish} ${matLabel} ${subcategory}`;
        const slug = `${cat.id}-${subcategory}-${prefix}-${finish}-${seq}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');

        const collections = buildCollections(cat.id, subcategory, material, globalIdx);
        const isWedding = collections.includes('bridal-collection');

        const legacyCategory: Exclude<LegacyCategoryId, 'all' | 'saved'> =
          collections.includes('mens-jewellery') && subcategory.toLowerCase().includes("men's")
            ? 'groom'
            : collections.includes('bridal-collection') &&
              (subcategory.toLowerCase().includes('bridal') ||
                subcategory.toLowerCase().includes('wedding'))
            ? 'bridal'
            : material === 'Silver'
            ? 'silver'
            : material === 'Diamond' || material === 'Platinum'
            ? 'diamond'
            : 'gold';

        const certPlaceholder =
          material === 'Silver'
            ? 'Placeholder: 925 Sterling Spec (Demo Data)'
            : material === 'Platinum'
            ? 'Placeholder: 950 Platinum Assay Spec (Demo Data)'
            : material === 'Diamond'
            ? 'Placeholder: Lab Grading Spec (Demo Data)'
            : 'Placeholder: Hallmark Spec (Verify in-store · Demo Data)';

        const tag =
          collections.includes('new-arrivals')
            ? 'New Arrival'
            : collections.includes('best-sellers')
            ? 'Best Seller'
            : isWedding
            ? 'Wedding Edit'
            : undefined;

        const variantOptions =
          cat.id === 'rings'
            ? ['Size 10', 'Size 12', 'Size 14', 'Size 16']
            : cat.id === 'bangles'
            ? ['Size 2.2', 'Size 2.4', 'Size 2.6', 'Size 2.8']
            : cat.id === 'chains' || cat.id === 'mangalsutra' || cat.id === 'necklace'
            ? ['16 in Standard', '18 in Classic', '20 in Long']
            : cat.id === 'anklets'
            ? ['9.5 in Pair', '10 in Pair', '10.5 in Pair']
            : ['Classic Polish', 'Antique Matte', 'High-Gloss Finish'];

        const compareAt =
          globalIdx % 5 === 0 ? Math.round((breakup.price * 1.12) / 100) * 100 : undefined;

        generated.push({
          id: `aur-${String(seq).padStart(3, '0')}`,
          slug,
          name,
          category: legacyCategory,
          isWedding,
          jewelleryCategory: cat.id,
          subcategory,
          jewelleryType: subcategory,
          material,
          purity,
          collections,
          price: breakup.price,
          compareAtPrice: compareAt,
          weightGrams,
          metalValue: breakup.metalValue,
          stoneValue: breakup.stoneValue,
          makingCharges: breakup.makingCharges,
          certification: certPlaceholder,
          huid: `DEMO-${cat.id.slice(0, 3).toUpperCase()}-${String(seq).padStart(4, '0')}`,
          tag,
          popularity: 95 - ((globalIdx * 7) % 68),
          isDemoData: true,
          image: imgRef.src,
          imageStyle: {
            position: imgRef.position,
            scale: Number(((imgRef.scale ?? 1) + ((globalIdx % 9) * 0.007)).toFixed(3)),
            filter: imgRef.filter,
          },
          imageSlot: `DEMO_${cat.id.toUpperCase()}_${String(seq).padStart(3, '0')}`,
          artDirection: `Dedicated 4:3 luxury studio photograph of ${name.toLowerCase()} on warm cream marble or dark velvet backdrop.`,
          shortDescription: `Demo catalog ${subcategory.toLowerCase()} crafted in ${purity} (${weightGrams.toFixed(1)} g approx.) for timeless Indian styling.`,
          story: `Illustrative demo specification for our ${cat.label} showroom. Designed to showcase how ${subcategory.toLowerCase()} pieces pair ${purity} structure with balanced proportions, secure clasps, and refined heirloom finishing.`,
          specifications: [
            `Demo gross weight: ${weightGrams.toFixed(1)} g · Material: ${purity}`,
            `Category: ${cat.label} · Type: ${subcategory}`,
            `Reference SKU: DEMO-${String(seq).padStart(4, '0')} (Placeholder)`,
            'Replace with final assayed specifications before live sale',
          ],
          variants: variantOptions,
        });

        seq += 1;
        globalIdx += 1;
      }
    });
  }

  return generated;
}
