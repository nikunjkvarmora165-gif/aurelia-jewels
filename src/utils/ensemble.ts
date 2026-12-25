import type { JewelleryCategoryId, Product } from '../data/catalog';
import { ROYAL_MUSE_MEDIA } from '../data/royalMuse';

export type HeroEditionId = 'noir' | 'royal';

export interface HeroEdition {
  id: HeroEditionId;
  shortLabel: string;
  kicker: string;
  headline: string;
  subheadline: string;
  description: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
  objectPosition: string;
  mobileObjectPosition: string;
  accentTint: string;
  featuredSlug: string;
  campaignTargetId: string;
}

export const HERO_EDITIONS: HeroEdition[] = [
  {
    id: 'noir',
    shortLabel: 'Noir & Diamonds',
    kicker: 'Aurelia Jewels · Signature Edition',
    headline: 'NOIR COUTURE',
    subheadline: 'Diamonds in Velvet Silence.',
    description:
      'Architectural white diamonds, pear-cut emerald drops, and obsidian couture poise—modeled exclusively by The Royal Muse.',
    image: ROYAL_MUSE_MEDIA.noirHero,
    mobileImage: ROYAL_MUSE_MEDIA.diamondMuse,
    imageAlt:
      'The Royal Muse wearing the Aurelia Jewels Noir Couture black velvet off-shoulder gown with emerald-drop diamond collar necklace, chandelier earrings, solitaire ring, and diamond tennis bracelet',
    objectPosition: '76% 18%',
    mobileObjectPosition: '50% 18%',
    accentTint: 'rgba(209, 173, 98, 0.14)',
    featuredSlug: 'emerald-diamond-drop-necklace-set',
    campaignTargetId: 'diamond-muse',
  },
  {
    id: 'royal',
    shortLabel: 'Royal Bridal Gold',
    kicker: 'Aurelia Jewels · Brand Ambassador',
    headline: 'THE ROYAL MUSE',
    subheadline: 'Wear Your Royalty.',
    description:
      'Discover timeless beauty, extraordinary craftsmanship and jewellery designed to celebrate every royal moment.',
    image: ROYAL_MUSE_MEDIA.heroCinematic,
    mobileImage: ROYAL_MUSE_MEDIA.bridalQueen,
    imageAlt:
      'The Royal Muse in deep burgundy silk saree with uncut polki kundan choker, pearl rani haar, chandbali earrings, and maang tikka',
    objectPosition: '76% 18%',
    mobileObjectPosition: '50% 16%',
    accentTint: 'rgba(130, 32, 52, 0.22)',
    featuredSlug: 'rani-haar-bridal-necklace-set',
    campaignTargetId: 'bridal-queen',
  },
];

export type EnsembleModeId = 'noir-diamonds' | 'royal-gold';

export type EnsembleSlotId = 'necklace' | 'earrings' | 'wrist' | 'ring' | 'accent';

export interface EnsembleSlotConfig {
  id: EnsembleSlotId;
  label: string;
  categories: JewelleryCategoryId[];
  preferredSlugs: string[];
}

export interface EnsembleModeConfig {
  id: EnsembleModeId;
  label: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  portrait: string;
  portraitAlt: string;
  accentHex: string;
  surfaceClass: string;
  slots: EnsembleSlotConfig[];
}

export const ENSEMBLE_MODES: EnsembleModeConfig[] = [
  {
    id: 'noir-diamonds',
    label: 'Noir Diamonds',
    eyebrow: 'Bespoke Evening Vault',
    headline: 'Curate Your Noir Ensemble',
    subtitle:
      'Pair five coordinated pieces across collar, chandelier drops, tennis wristwear, solitaire, and evening accent—priced live from our showroom.',
    portrait: ROYAL_MUSE_MEDIA.diamondMuse,
    portraitAlt:
      'The Royal Muse in Noir Couture black velvet evening styling with emerald-drop diamond collar',
    accentHex: '#E8CF93',
    surfaceClass: 'bg-[#0C0D10]',
    slots: [
      {
        id: 'necklace',
        label: 'Necklace',
        categories: ['sets', 'necklace'],
        preferredSlugs: [
          'emerald-diamond-drop-necklace-set',
          'necklace-choker-zaveri-classic-17',
          'necklace-pendant-necklace-tara-artisan-16',
        ],
      },
      {
        id: 'earrings',
        label: 'Earrings',
        categories: ['earrings'],
        preferredSlugs: [
          'earrings-drop-earrings-kundanika-artisan-80',
          'earrings-chandbali-rajwadi-royal-64',
        ],
      },
      {
        id: 'wrist',
        label: 'Bracelet / Bangle',
        categories: ['bracelets', 'bangles'],
        preferredSlugs: [
          'bracelets-diamond-bracelets-raghav-classic-172',
        ],
      },
      {
        id: 'ring',
        label: 'Ring',
        categories: ['rings'],
        preferredSlugs: [
          'solitaire-diamond-engagement-ring',
          'halo-eternity-diamond-band',
        ],
      },
      {
        id: 'accent',
        label: 'Evening Accent',
        categories: ['chains', 'mangalsutra', 'anklets'],
        preferredSlugs: [],
      },
    ],
  },
  {
    id: 'royal-gold',
    label: 'Royal Bridal Gold',
    eyebrow: 'Bespoke Bridal Vault',
    headline: 'Curate Your Bridal Trousseau',
    subtitle:
      'Compose a heirloom-inspired ceremonial suite across bridal necklace, chandbalis, kangans, statement ring, and maang tikka.',
    portrait: ROYAL_MUSE_MEDIA.bridalQueen,
    portraitAlt:
      'The Royal Muse in Royal Bridal maroon velvet lehenga with complete bridal kundan suite',
    accentHex: '#D1AD62',
    surfaceClass: 'bg-[#17090D]',
    slots: [
      {
        id: 'necklace',
        label: 'Bridal Necklace',
        categories: ['necklace', 'sets'],
        preferredSlugs: [
          'rani-haar-bridal-necklace-set',
          'lakshmi-temple-gold-necklace',
          'necklace-choker-aaravya-heritage-16',
        ],
      },
      {
        id: 'earrings',
        label: 'Bridal Earrings',
        categories: ['earrings'],
        preferredSlugs: [
          'kundan-bridal-chandbali-earrings',
          'jhumka-gold-earrings',
        ],
      },
      {
        id: 'wrist',
        label: 'Bangles / Kangan',
        categories: ['bangles', 'bracelets'],
        preferredSlugs: [
          'bridal-kundan-bangles-stack',
          'bangles-gold-bangles-aaravya-heritage-40',
        ],
      },
      {
        id: 'ring',
        label: 'Ring',
        categories: ['rings'],
        preferredSlugs: [
          'rings-gold-rings-devika-heritage-84',
          'rings-gold-rings-saffron-classic-85',
        ],
      },
      {
        id: 'accent',
        label: 'Maang Tikka / Nath',
        categories: ['traditional'],
        preferredSlugs: [
          'traditional-maang-tikka-rajwadi-heirloom-187',
          'traditional-nath-surya-radiant-191',
        ],
      },
    ],
  },
];

export function getEnsembleMode(modeId: EnsembleModeId): EnsembleModeConfig {
  return ENSEMBLE_MODES.find((m) => m.id === modeId) ?? ENSEMBLE_MODES[0];
}

export function getSlotOptions(
  catalog: Product[],
  modeId: EnsembleModeId,
  slotId: EnsembleSlotId,
  maxCount = 4
): Product[] {
  const mode = getEnsembleMode(modeId);
  const slot = mode.slots.find((s) => s.id === slotId);
  if (!slot) return [];

  const preferred: Product[] = [];
  for (const slug of slot.preferredSlugs) {
    const found = catalog.find((item) => item.slug === slug);
    if (found && !preferred.some((p) => p.id === found.id)) {
      preferred.push(found);
    }
  }

  const wantedMaterial = modeId === 'noir-diamonds' ? ['Diamond', 'Platinum', 'Silver'] : ['Gold'];
  const candidates = catalog.filter(
    (item) =>
      slot.categories.includes(item.jewelleryCategory) &&
      !preferred.some((p) => p.id === item.id) &&
      wantedMaterial.includes(item.material)
  );

  const fallback = catalog.filter(
    (item) =>
      slot.categories.includes(item.jewelleryCategory) &&
      !preferred.some((p) => p.id === item.id) &&
      !candidates.some((p) => p.id === item.id)
  );

  const sortedCandidates = [...candidates].sort((a, b) => b.popularity - a.popularity);
  return [...preferred, ...sortedCandidates, ...fallback].slice(0, maxCount);
}

export function getDefaultEnsemble(
  catalog: Product[],
  modeId: EnsembleModeId
): Record<EnsembleSlotId, Product | null> {
  const mode = getEnsembleMode(modeId);
  const result = {} as Record<EnsembleSlotId, Product | null>;
  for (const slot of mode.slots) {
    const opts = getSlotOptions(catalog, modeId, slot.id, 4);
    result[slot.id] = opts[0] ?? null;
  }
  return result;
}

export interface EnsembleSummary {
  itemCount: number;
  totalWeightGrams: number;
  totalPriceINR: number;
  estimatedGstINR: number;
  baseValueINR: number;
}

export function calculateEnsembleSummary(products: (Product | null | undefined)[]): EnsembleSummary {
  const selected = products.filter((p): p is Product => Boolean(p));
  const totalPriceINR = selected.reduce((sum, p) => sum + p.price, 0);
  const totalWeightGrams = Number(
    selected.reduce((sum, p) => sum + p.weightGrams, 0).toFixed(1)
  );
  const baseValueINR = Math.round(totalPriceINR / 1.03);
  const estimatedGstINR = totalPriceINR - baseValueINR;
  return {
    itemCount: selected.length,
    totalWeightGrams,
    totalPriceINR,
    estimatedGstINR,
    baseValueINR,
  };
}
