import type { Product } from './catalog';

export type RoyalCampaignId =
  | 'golden-queen'
  | 'emerald-princess'
  | 'bridal-queen'
  | 'diamond-muse';

export type RoyalGalleryFilter = 'all' | RoyalCampaignId | 'atelier';

export interface JewelleryHotspot {
  id: string;
  label: string;
  categoryLabel: string;
  /** Horizontal pin offset inside the portrait frame (0–100%). */
  x: number;
  /** Vertical pin offset inside the portrait frame (0–100%). */
  y: number;
  /** Slug matching an existing Product record in CATALOG. */
  productSlug: string;
}

export interface RoyalCampaign {
  id: RoyalCampaignId;
  chapter: string;
  title: string;
  shortTitle: string;
  attire: string;
  jewelleryFocus: string;
  tagline: string;
  description: string;
  moodNote: string;
  paletteLabel: string;
  /** Accent hex strictly for restrained theme details & active states. */
  accentHex: string;
  surfaceHex: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  hotspots: JewelleryHotspot[];
}

export interface RoyalGalleryItem {
  id: string;
  campaignId: RoyalCampaignId | 'atelier';
  campaignLabel: string;
  title: string;
  caption: string;
  aspect: 'portrait' | 'landscape';
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export interface CrownChapter {
  number: string;
  title: string;
  detail: string;
}

export const ROYAL_MUSE_MEDIA = {
  noirHero: '/src/assets/images/new_muse_noir_hero_1798175134258.jpg',
  heroCinematic: '/src/assets/images/new_muse_hero_cinematic_1798173260473.jpg',
  goldenQueen: '/src/assets/images/new_muse_golden_queen_1798173234099.jpg',
  emeraldPrincess: '/src/assets/images/new_muse_emerald_princess_1798173261226.jpg',
  bridalQueen: '/src/assets/images/new_muse_bridal_queen_1798173262436.jpg',
  diamondMuse: '/src/assets/images/new_muse_diamond_muse_1798173264313.jpg',
  behindCrown: '/src/assets/images/new_muse_behind_crown_1798173264997.jpg',
} as const;

export const ROYAL_MUSE_IDENTITY = {
  brandName: 'Aurelia Jewels',
  title: 'The Royal Muse',
  tagline: 'Wear Your Royalty.',
  heroKicker: 'Aurelia Jewels · Brand Ambassador',
  heroHeadline: 'THE ROYAL MUSE',
  heroSubheadline: 'Wear Your Royalty.',
  heroDescription:
    'Discover timeless beauty, extraordinary craftsmanship and jewellery designed to celebrate every royal moment.',
  heroCta: 'EXPLORE COLLECTION',
  manifestoEyebrow: 'Meet Our Muse',
  manifestoHeading: 'One timeless face across four royal eras.',
  manifestoBody:
    'Conceived exclusively for Aurelia Jewels, The Royal Muse is our permanent fictional AI-created Indian fashion ambassador. Designed with classic expressive features, graceful poise, and long styled dark hair, she maintains one consistent identity across every campaign—allowing you to explore how heritage gold, uncut kundan, bridal polki, and modern diamonds live together on skin.',
  transparencyNote:
    'The Royal Muse is an original AI-generated fictional character created for Aurelia Jewels. She does not depict or imply endorsement by any real person or celebrity.',
  identityTraits: [
    { label: 'Ambassador Title', value: 'The Royal Muse' },
    { label: 'House Signature', value: 'Wear Your Royalty.' },
    { label: 'Campaigns', value: '4 Royal Editions' },
    { label: 'Identity', value: 'Original AI Character' },
  ],
} as const;

export const ROYAL_CAMPAIGNS: RoyalCampaign[] = [
  {
    id: 'golden-queen',
    chapter: '01',
    title: 'The Golden Queen',
    shortTitle: 'Golden Queen',
    attire: 'Ivory Cream Zari Silk Saree',
    jewelleryFocus: '22K Antique Temple Gold',
    tagline: 'Sunlit sandstone, warm gold, quiet authority.',
    description:
      'Layered temple necklaces, sculpted bell jhumkas, and stacked 22K gold bangles glow against handwoven ivory silk—celebrating enduring Indian heritage with modern restraint.',
    moodNote: 'Shot in morning colonnade light to reveal hand-engraved matte gold relief.',
    paletteLabel: 'Ivory Cream & Champagne Gold',
    accentHex: '#D1AD62',
    surfaceHex: '#17130E',
    image: ROYAL_MUSE_MEDIA.goldenQueen,
    imageAlt:
      'The Royal Muse in an ivory cream silk saree with antique gold zari border wearing layered 22K gold temple necklaces, jhumka earrings, stacked bangles, and a gold ring',
    objectPosition: 'center 20%',
    hotspots: [
      {
        id: 'gq-earrings',
        label: 'Antique Temple Jhumkas',
        categoryLabel: 'Earrings',
        x: 64,
        y: 31,
        productSlug: 'jhumka-gold-earrings',
      },
      {
        id: 'gq-temple-necklace',
        label: 'Lakshmi Temple Gold Necklace',
        categoryLabel: 'Necklace',
        x: 53,
        y: 42,
        productSlug: 'lakshmi-temple-gold-necklace',
      },
      {
        id: 'gq-long-haar',
        label: '22K Gold Long Haar',
        categoryLabel: 'Long Haar',
        x: 49,
        y: 58,
        productSlug: 'necklace-long-haar-lumina-artisan-29',
      },
      {
        id: 'gq-bangles',
        label: 'Stacked 22K Gold Bangles',
        categoryLabel: 'Bangles',
        x: 71,
        y: 78,
        productSlug: 'bangles-gold-bangles-aaravya-heritage-40',
      },
      {
        id: 'gq-ring',
        label: 'Sculpted Gold Statement Ring',
        categoryLabel: 'Ring',
        x: 44,
        y: 86,
        productSlug: 'rings-gold-rings-devika-heritage-84',
      },
    ],
  },
  {
    id: 'emerald-princess',
    chapter: '02',
    title: 'The Emerald Princess',
    shortTitle: 'Emerald Princess',
    attire: 'Emerald Green Zardozi Lehenga',
    jewelleryFocus: 'Uncut Kundan & Polki',
    tagline: 'Deep velvet greens lit by champagne lanterns.',
    description:
      'A regal pairing of royal emerald velvet and luminous polki kundan. Uncut stone chokers, crescent chandbalis, and a delicate maang tikka frame every turn with palace poise.',
    moodNote: 'Balanced cool emerald silk against warm antique gold kundan settings.',
    paletteLabel: 'Emerald Green & Antique Gold',
    accentHex: '#3B9B7B',
    surfaceHex: '#0A211A',
    image: ROYAL_MUSE_MEDIA.emeraldPrincess,
    imageAlt:
      'The Royal Muse in an emerald green velvet lehenga with gold zardozi embroidery wearing a kundan emerald choker, chandbali earrings, maang tikka, kundan bangles, and ring',
    objectPosition: 'center 20%',
    hotspots: [
      {
        id: 'ep-tikka',
        label: 'Heritage Maang Tikka',
        categoryLabel: 'Maang Tikka',
        x: 50,
        y: 17,
        productSlug: 'traditional-maang-tikka-aaravya-heritage-184',
      },
      {
        id: 'ep-earrings',
        label: 'Kundan Chandbali Earrings',
        categoryLabel: 'Earrings',
        x: 40,
        y: 31,
        productSlug: 'kundan-bridal-chandbali-earrings',
      },
      {
        id: 'ep-choker',
        label: 'Heritage Kundan Choker',
        categoryLabel: 'Choker',
        x: 52,
        y: 39,
        productSlug: 'necklace-choker-aaravya-heritage-16',
      },
      {
        id: 'ep-bangles',
        label: 'Kundan Gold Bangle Stack',
        categoryLabel: 'Bangles',
        x: 42,
        y: 69,
        productSlug: 'bangles-gold-bangles-zaveri-classic-41',
      },
      {
        id: 'ep-ring',
        label: 'Classic Gold Cocktail Ring',
        categoryLabel: 'Ring',
        x: 56,
        y: 71,
        productSlug: 'rings-gold-rings-saffron-classic-85',
      },
    ],
  },
  {
    id: 'bridal-queen',
    chapter: '03',
    title: 'The Bridal Queen',
    shortTitle: 'Bridal Queen',
    attire: 'Maroon Velvet Bridal Lehenga',
    jewelleryFocus: 'Complete Bridal Trousseau',
    tagline: 'Heirloom bridal grandeur shaped for sacred vows.',
    description:
      'The signature bridal campaign brings together layered rani haars, a carved polki choker, pearl-chain nath, maang tikka, heavy bridal kangans, and ceremonial rings beneath warm lantern arches.',
    moodNote: 'Framed in royal burgundy velvet echoing timeless Indian wedding portraiture.',
    paletteLabel: 'Royal Burgundy & Heirloom Gold',
    accentHex: '#C96A7A',
    surfaceHex: '#250910',
    image: ROYAL_MUSE_MEDIA.bridalQueen,
    imageAlt:
      'The Royal Muse as The Bridal Queen in a maroon velvet bridal lehenga and sheer veil wearing layered bridal kundan choker, pearl rani haar, nath, maang tikka, chandbalis, bridal bangles, and ring',
    objectPosition: 'center 20%',
    hotspots: [
      {
        id: 'bq-tikka',
        label: 'Rajwadi Bridal Maang Tikka',
        categoryLabel: 'Maang Tikka',
        x: 50,
        y: 18,
        productSlug: 'traditional-maang-tikka-rajwadi-heirloom-187',
      },
      {
        id: 'bq-nath',
        label: 'Pearl-Chain Bridal Nath',
        categoryLabel: 'Nath',
        x: 56,
        y: 33,
        productSlug: 'traditional-nath-surya-radiant-191',
      },
      {
        id: 'bq-earrings',
        label: 'Royal Bridal Chandbalis',
        categoryLabel: 'Earrings',
        x: 40,
        y: 37,
        productSlug: 'earrings-chandbali-rajwadi-royal-64',
      },
      {
        id: 'bq-choker',
        label: 'Bridal Diamond & Polki Choker',
        categoryLabel: 'Choker',
        x: 52,
        y: 45,
        productSlug: 'necklace-choker-zaveri-classic-17',
      },
      {
        id: 'bq-haar',
        label: 'Rani Haar Bridal Necklace Set',
        categoryLabel: 'Rani Haar',
        x: 50,
        y: 63,
        productSlug: 'rani-haar-bridal-necklace-set',
      },
      {
        id: 'bq-bangles',
        label: 'Bridal Kundan Bangles Stack',
        categoryLabel: 'Bridal Kangan',
        x: 28,
        y: 84,
        productSlug: 'bridal-kundan-bangles-stack',
      },
      {
        id: 'bq-ring',
        label: 'Diamond Eternity Band',
        categoryLabel: 'Ring',
        x: 47,
        y: 90,
        productSlug: 'halo-eternity-diamond-band',
      },
    ],
  },
  {
    id: 'diamond-muse',
    chapter: '04',
    title: 'The Diamond Muse',
    shortTitle: 'Diamond Muse',
    attire: 'Sculpted Black Velvet Evening Gown',
    jewelleryFocus: 'Natural Certified Diamonds',
    tagline: 'Midnight clarity, razor brilliance, pure poise.',
    description:
      'Designed for global black-tie evenings and receptions, architectural white diamonds and pear-drop emeralds gleam effortlessly against sculpted black velvet and dark obsidian shadow.',
    moodNote: 'Crisp studio rim lighting calibrated to highlight diamond fire without glare.',
    paletteLabel: 'Obsidian Black & Diamond White',
    accentHex: '#E8CF93',
    surfaceHex: '#0F1113',
    image: ROYAL_MUSE_MEDIA.diamondMuse,
    imageAlt:
      'The Royal Muse in an elegant sculpted black velvet off-shoulder gown wearing an emerald and diamond drop collar necklace, diamond chandelier earrings, tennis bracelet, and solitaire diamond ring',
    objectPosition: 'center 22%',
    hotspots: [
      {
        id: 'dm-earrings',
        label: 'Diamond Drop Chandeliers',
        categoryLabel: 'Earrings',
        x: 68,
        y: 34,
        productSlug: 'earrings-drop-earrings-kundanika-artisan-80',
      },
      {
        id: 'dm-necklace',
        label: 'Emerald & Diamond Collar Set',
        categoryLabel: 'Necklace Set',
        x: 49,
        y: 52,
        productSlug: 'emerald-diamond-drop-necklace-set',
      },
      {
        id: 'dm-ring',
        label: 'Solitaire Engagement Ring',
        categoryLabel: 'Ring',
        x: 69,
        y: 59,
        productSlug: 'solitaire-diamond-engagement-ring',
      },
      {
        id: 'dm-bracelet',
        label: '18K Diamond Tennis Bracelet',
        categoryLabel: 'Bracelet',
        x: 81,
        y: 81,
        productSlug: 'bracelets-diamond-bracelets-raghav-classic-172',
      },
    ],
  },
];

export const ROYAL_GALLERY_ITEMS: RoyalGalleryItem[] = [
  {
    id: 'gal-hero',
    campaignId: 'bridal-queen',
    campaignLabel: 'Campaign Key Visual',
    title: 'Wear Your Royalty',
    caption:
      'Signature widescreen hero portrait introducing The Royal Muse in burgundy silk under sandstone arch chiaroscuro.',
    aspect: 'landscape',
    image: ROYAL_MUSE_MEDIA.heroCinematic,
    imageAlt: 'Cinematic campaign portrait of The Royal Muse in royal burgundy silk',
    objectPosition: '75% 22%',
  },
  {
    id: 'gal-golden',
    campaignId: 'golden-queen',
    campaignLabel: 'The Golden Queen',
    title: 'Ivory & 22K Temple Gold',
    caption:
      'Handwoven ivory cream zari silk styled with layered antique gold temple jewellery and sculpted jhumkas.',
    aspect: 'portrait',
    image: ROYAL_MUSE_MEDIA.goldenQueen,
    imageAlt: 'The Golden Queen look in ivory silk saree and antique gold jewellery',
    objectPosition: 'center 20%',
  },
  {
    id: 'gal-emerald',
    campaignId: 'emerald-princess',
    campaignLabel: 'The Emerald Princess',
    title: 'Emerald Velvet & Kundan',
    caption:
      'Deep emerald green zardozi lehenga paired with uncut polki choker, chandbali earrings, and maang tikka.',
    aspect: 'portrait',
    image: ROYAL_MUSE_MEDIA.emeraldPrincess,
    imageAlt: 'The Emerald Princess look in emerald green lehenga and kundan jewellery',
    objectPosition: 'center 20%',
  },
  {
    id: 'gal-bridal',
    campaignId: 'bridal-queen',
    campaignLabel: 'The Bridal Queen',
    title: 'Maroon Bridal Trousseau',
    caption:
      'Opulent maroon bridal lehenga completed with rani haar, polki choker, nath, bridal bangles, and ring.',
    aspect: 'portrait',
    image: ROYAL_MUSE_MEDIA.bridalQueen,
    imageAlt: 'The Bridal Queen in maroon velvet lehenga and traditional bridal jewellery',
    objectPosition: 'center 20%',
  },
  {
    id: 'gal-diamond',
    campaignId: 'diamond-muse',
    campaignLabel: 'The Diamond Muse',
    title: 'Noir Couture & Diamonds',
    caption:
      'Modern black velvet evening silhouette illuminated by emerald-drop diamond collar, chandelier drops, and solitaire.',
    aspect: 'portrait',
    image: ROYAL_MUSE_MEDIA.diamondMuse,
    imageAlt: 'The Diamond Muse in black velvet evening gown with fine diamonds',
    objectPosition: 'center 22%',
  },
  {
    id: 'gal-atelier',
    campaignId: 'atelier',
    campaignLabel: 'Behind The Crown',
    title: 'Inside the Atelier Study',
    caption:
      'Warm brass lamplight, velvet trays of antique necklaces, and hand-rendered design sketches guiding every campaign silhouette.',
    aspect: 'landscape',
    image: ROYAL_MUSE_MEDIA.behindCrown,
    imageAlt: 'The Royal Muse reviewing jewellery sketches and gold necklaces on burgundy velvet trays',
    objectPosition: 'center 32%',
  },
];

export const BEHIND_THE_CROWN_CHAPTERS: CrownChapter[] = [
  {
    number: '01',
    title: 'Unified Character Design',
    detail:
      'Every portrait shares one locked fictional facial identity, skin warmth, brow line, and expressive gaze—giving Aurelia Jewels a cohesive house face across seasons.',
  },
  {
    number: '02',
    title: 'Palette & Textile Pairing',
    detail:
      'Each campaign pairs a distinct Indian colour story—ivory silk, emerald velvet, royal burgundy, and noir couture—so metal tones and gemstones speak without visual clutter.',
  },
  {
    number: '03',
    title: 'Shoppable Styling Maps',
    detail:
      'Every necklace, earring, bangle, ring, nath, and maang tikka visible on The Royal Muse connects directly to its corresponding showroom piece for instant exploration.',
  },
  {
    number: '04',
    title: 'Honest AI Provenance',
    detail:
      'The Royal Muse is transparently presented as an original AI-generated fictional ambassador crafted exclusively for Aurelia Jewels—never imitating real celebrities.',
  },
];

export interface ResolvedHotspot {
  hotspot: JewelleryHotspot;
  product: Product;
}

export function getCampaignById(id: RoyalCampaignId): RoyalCampaign {
  return ROYAL_CAMPAIGNS.find((c) => c.id === id) ?? ROYAL_CAMPAIGNS[0];
}

export function resolveCampaignHotspots(
  campaign: RoyalCampaign,
  catalog: Product[]
): ResolvedHotspot[] {
  const results: ResolvedHotspot[] = [];
  for (const hotspot of campaign.hotspots) {
    const product = catalog.find((item) => item.slug === hotspot.productSlug);
    if (product) {
      results.push({ hotspot, product });
    }
  }
  return results;
}

export function filterGalleryByCampaign(
  items: RoyalGalleryItem[],
  filter: RoyalGalleryFilter
): RoyalGalleryItem[] {
  if (filter === 'all') return items;
  return items.filter((item) => item.campaignId === filter);
}
