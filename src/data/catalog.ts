import {
  generateExtendedShowroomProducts,
  type JewelleryCategoryId,
  type LegacyCategoryId,
  type MainCollectionId,
  type MaterialType,
  type MetalPurity,
  type ShowroomProductRecord,
} from './showroomData';

export type CategoryId = LegacyCategoryId;
export type { JewelleryCategoryId, MainCollectionId, MaterialType, MetalPurity };
export type Product = ShowroomProductRecord;

export interface JournalArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PolicyDocument {
  id: 'privacy' | 'returns' | 'shipping' | 'terms';
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export const HERO_MEDIA = {
  portrait: '/src/assets/images/new_muse_bridal_queen_1798173262436.jpg',
  alt: 'The Royal Muse in deep burgundy velvet wearing the Aurelia Jewels gold kundan choker, pearl rani haar, chandbali earrings, nath, and maang tikka',
  featuredSlug: 'rani-haar-bridal-necklace-set',
  imageSlot: 'HERO_01_BRIDAL_PORTRAIT',
  artDirection:
    'Vertical 3:4 portrait of The Royal Muse in deep burgundy bridal wear with layered kundan & pearl rani haar in warm architectural shadow.',
};

export const WEDDING_SPOTLIGHT_MEDIA = {
  bridal: {
    image: '/src/assets/images/bridal_gold_bangles_stack_1798169101739.jpg',
    alt: 'Stack of 22K gold kundan bridal bangles with ruby cabochons and seed pearl edging',
    title: 'Bridal Trousseau',
    subtitle: 'Rani haars, polki chandbalis, kundan bangle stacks, and temple heirlooms for every ceremony.',
    targetCategory: 'bridal' as CategoryId,
  },
  groom: {
    image: '/src/assets/images/groom_royal_kantha_kalgi_1798169097734.jpg',
    alt: 'Royal Indian groom 22K gold polki kalgi turban ornament and emerald pearl kantha necklace',
    title: 'Royal Groom Edit',
    subtitle: 'Regal kalgi sarpech ornaments, layered kanthas, emerald sherwani brooches, and heirloom kadas.',
    targetCategory: 'groom' as CategoryId,
  },
  couple: {
    image: '/src/assets/images/wedding_couple_suite_1798169101762.jpg',
    alt: 'Matched Indian bride and groom gold kundan and emerald wedding jewellery suite on dark bronze tray',
    title: 'Bride & Groom Wedding Suites',
    subtitle: 'Coordinated ceremonial parures designed together for cohesive photography and generational keepsake value.',
    targetCategory: 'wedding' as CategoryId,
  },
};

export const ATELIER_MEDIA = {
  showcase: '/src/assets/images/emerald_diamond_parure_1798168161459.jpg',
  alt: 'Aurelia Jewels 18K gold emerald and diamond drop necklace set with chandelier earrings on matte dark basalt',
  imageSlot: 'ATELIER_01_EMERALD_PARURE',
  artDirection:
    '4:3 dramatic museum spotlight photograph of high-jewelry emerald and diamond parure against matte obsidian stone.',
};

export const CATEGORIES: { id: CategoryId; label: string; meta: string }[] = [
  { id: 'all', label: 'All Pieces', meta: 'Full Collection' },
  { id: 'wedding', label: 'Wedding', meta: 'Bridal & Groom Edit' },
  { id: 'bridal', label: 'Bridal', meta: '22K Kundan & Polki' },
  { id: 'groom', label: 'Groom', meta: 'Royal Men’s Heirlooms' },
  { id: 'gold', label: 'Gold', meta: '22K Gold (Demo Specs)' },
  { id: 'diamond', label: 'Diamond', meta: '18K Diamond (Demo Specs)' },
  { id: 'silver', label: 'Silver', meta: '925 Sterling' },
  { id: 'saved', label: 'Saved', meta: 'Your Wishlist' },
];

export const GUARANTEES = [
  {
    title: 'Hallmark Ready',
    detail: 'Placeholder purity & HUID slot for live inventory specs',
  },
  {
    title: 'Grading Placeholders',
    detail: 'Lab report slot ready for verified diamond certificates',
  },
  {
    title: 'Insured Shipping',
    detail: 'Demo policy template for tamper-evident delivery',
  },
  {
    title: 'Easy Returns',
    detail: 'Demo policy template for 15-day returns & exchange',
  },
];

const SIGNATURE_PRODUCTS: Product[] = [
  {
    id: 'aur-015',
    slug: 'eternal-vows-wedding-suite',
    name: 'Eternal Vows Bride & Groom Suite',
    category: 'wedding',
    isWedding: true,
    jewelleryCategory: 'sets',
    subcategory: 'Wedding Sets',
    jewelleryType: 'Wedding Set',
    material: 'Gold',
    purity: '22K Gold',
    collections: ['gold-jewellery', 'bridal-collection', 'mens-jewellery', 'best-sellers'],
    price: 1460000,
    weightGrams: 118.0,
    metalValue: 865000,
    stoneValue: 398000,
    makingCharges: 154476,
    certification: 'Placeholder: Hallmark & Gem Spec (Demo Data)',
    huid: 'DEMO-SIG-0015',
    tag: 'Wedding Edit',
    popularity: 99,
    isDemoData: true,
    image: '/src/assets/images/wedding_couple_suite_1798169101762.jpg',
    imageStyle: { position: 'center center', scale: 1 },
    imageSlot: 'PROD_15_WEDDING_SUITE',
    artDirection:
      '4:3 antique bronze tray presenting coordinated bridal kundan choker and maang tikka alongside groom emerald brooch, cufflinks, and pearl sarpech.',
    shortDescription:
      'Matched ceremonial suite pairing a bridal polki choker and maang tikka with a groom’s emerald brooch, cufflinks, and sarpech.',
    story:
      'Conceived as a single heirloom narrative for the wedding couple, this demo showcase tray unites deep ruby-hue bridal accents with emerald tones for the groom in warm 22K antique gold styling.',
    specifications: [
      'Demo gross weight: 118.0 g across 6 ceremonial pieces',
      'Bride: Kundan choker + matching maang tikka',
      'Groom: Emerald sherwani brooch, cufflinks & pearl sarpech',
      'Placeholder SKU DEMO-SIG-0015 — verify live specs in showroom',
    ],
    variants: ['Ruby & Emerald Heritage Pair', 'All-Emerald Royal Pair'],
  },
  {
    id: 'aur-001',
    slug: 'rani-haar-bridal-necklace-set',
    name: 'Rani Haar Bridal Necklace Set',
    category: 'bridal',
    isWedding: true,
    jewelleryCategory: 'necklace',
    subcategory: 'Rani Haar',
    jewelleryType: 'Rani Haar',
    material: 'Gold',
    purity: '22K Gold',
    collections: ['gold-jewellery', 'bridal-collection', 'best-sellers'],
    price: 1125000,
    weightGrams: 86.0,
    metalValue: 645000,
    stoneValue: 332000,
    makingCharges: 115233,
    certification: 'Placeholder: Hallmark & Polki Spec (Demo Data)',
    huid: 'DEMO-SIG-0001',
    tag: 'Heirloom',
    popularity: 98,
    isDemoData: true,
    image: '/src/assets/images/gold_rani_haar_flatlay_1798171395763.jpg',
    imageStyle: { position: 'center 52%', scale: 1.04 },
    imageSlot: 'PROD_01_RANI_HAAR',
    artDirection:
      'Editorial 4:3 close-up of layered pearl rani haar with ruby teardrop drops and antique 22K kundan choker on dark raw silk.',
    shortDescription:
      'Multi-strand pearl rani haar paired with an uncut polki kundan choker and ruby cabochon drops.',
    story:
      'A signature bridal silhouette balancing regal drape with articulated links that contour cleanly to the collarbone across every ceremony. Shown with placeholder demo pricing and weight.',
    specifications: [
      'Demo gross weight: 86.0 g · Net 22K gold placeholder: 74.2 g',
      'Includes matching kundan choker, pearl rani haar & ear studs',
      'Reverse enamelling inspired by heritage Jaipur craft',
      'Placeholder SKU DEMO-SIG-0001 — verify in showroom',
    ],
    variants: ['22K Antique Yellow Gold', '22K Matte Heirloom Gold'],
  },
  {
    id: 'aur-010',
    slug: 'royal-kundan-groom-kantha-kalgi',
    name: 'Royal Groom Kantha & Kalgi Set',
    category: 'groom',
    isWedding: true,
    jewelleryCategory: 'sets',
    subcategory: 'Wedding Sets',
    jewelleryType: 'Groom Wedding Set',
    material: 'Gold',
    purity: '22K Gold',
    collections: ['gold-jewellery', 'bridal-collection', 'mens-jewellery', 'new-arrivals'],
    price: 785000,
    weightGrams: 68.5,
    metalValue: 492000,
    stoneValue: 184000,
    makingCharges: 86136,
    certification: 'Placeholder: Hallmark & Stone Spec (Demo Data)',
    huid: 'DEMO-SIG-0010',
    tag: 'Wedding Edit',
    popularity: 94,
    isDemoData: true,
    image: '/src/assets/images/groom_royal_kantha_kalgi_1798169097734.jpg',
    imageStyle: { position: 'center center', scale: 1 },
    imageSlot: 'PROD_10_GROOM_KANTHA_KALGI',
    artDirection:
      '4:3 studio luxury shot of royal 22K gold polki turban kalgi ornament alongside a multi-strand pearl and emerald groom kantha necklace.',
    shortDescription:
      'Five-strand natural pearl and emerald kantha necklace paired with an ornate uncut polki turban kalgi.',
    story:
      'Tailored for the modern royal groom, this coordinated duo drapes cleanly over raw silk or velvet sherwanis. Demo showroom specification shown for illustration.',
    specifications: [
      'Demo combined gross weight: 68.5 g (kantha + turban kalgi)',
      'Emerald-tone medallion with pearl drops',
      'Adjustable braided zari silk neck cord',
      'Placeholder SKU DEMO-SIG-0010',
    ],
    variants: ['Emerald & Pearl Edition', 'Ruby & Pearl Edition'],
  },
  {
    id: 'aur-013',
    slug: 'bridal-kundan-bangles-stack',
    name: 'Bridal Kundan Bangles & Kada Set',
    category: 'bridal',
    isWedding: true,
    jewelleryCategory: 'bangles',
    subcategory: 'Bridal Kangan',
    jewelleryType: 'Bridal Kangan',
    material: 'Gold',
    purity: '22K Gold',
    collections: ['gold-jewellery', 'bridal-collection', 'new-arrivals'],
    price: 595000,
    weightGrams: 64.0,
    metalValue: 418000,
    stoneValue: 94000,
    makingCharges: 65670,
    certification: 'Placeholder: Hallmark Spec (Demo Data)',
    huid: 'DEMO-SIG-0013',
    tag: 'New Arrival',
    popularity: 92,
    isDemoData: true,
    image: '/src/assets/images/bridal_gold_bangles_stack_1798169101739.jpg',
    imageStyle: { position: 'center center', scale: 1 },
    imageSlot: 'PROD_13_BRIDAL_BANGLES',
    artDirection:
      '4:3 dark oxblood velvet still life of 4 stacked 22K gold kundan bangles inlaid with oval ruby cabochons and fine seed-pearl rims.',
    shortDescription:
      'Matched set of four 22K gold bridal kadas inlaid with ruby cabochons, polki accents, and pearl borders.',
    story:
      'Engineered with smooth inner gallery sleeves and discreet screw-hinge locks so the entire stack glides comfortably past the wrist. Sample specification provided as demo data.',
    specifications: [
      'Set of 4 bangles · Demo gross weight 64.0 g',
      'Concealed screw-hinge clasps on all four pieces',
      'Seed-pearl edging with ruby-tone cabochon accents',
      'Available in Indian bangle sizes 2.2, 2.4, 2.6, and 2.8',
    ],
    variants: ['Size 2.4', 'Size 2.6', 'Size 2.8'],
  },
  {
    id: 'aur-012',
    slug: 'heritage-groom-kada-signet-set',
    name: 'Heritage Groom Kada & Signet Set',
    category: 'groom',
    isWedding: true,
    jewelleryCategory: 'bangles',
    subcategory: 'Kada',
    jewelleryType: "Men's Kada",
    material: 'Gold',
    purity: '22K Gold',
    collections: ['gold-jewellery', 'mens-jewellery', 'bridal-collection', 'new-arrivals'],
    price: 368000,
    weightGrams: 42.2,
    metalValue: 282000,
    stoneValue: 42000,
    makingCharges: 33282,
    certification: 'Placeholder: Hallmark & Diamond Spec (Demo Data)',
    huid: 'DEMO-SIG-0012',
    tag: 'New Arrival',
    popularity: 91,
    isDemoData: true,
    image: '/src/assets/images/groom_gold_kada_ring_1798169098022.jpg',
    imageStyle: { position: 'center center', scale: 1 },
    imageSlot: 'PROD_12_GROOM_KADA_SET',
    artDirection:
      '4:3 moody studio macro of engraved 22K antique gold men’s kada bracelet, square solitaire signet ring, and Cuban link chain on basalt.',
    shortDescription:
      'Hand-engraved 22K antique gold men’s kada paired with a square solitaire diamond signet ring.',
    story:
      'Substantial without excess, every scroll along the kada band features a satin heirloom burnish built for ceremonial and everyday wear. Demo SKU specifications listed.',
    specifications: [
      'Demo combined weight: 42.2 g (kada + signet ring)',
      'Hinged oval kada silhouette for everyday comfort',
      'Placeholder SKU DEMO-SIG-0012',
      'Verify final weight and stone grade in showroom',
    ],
    variants: ['Kada + Signet Ring', 'Add 22 in Curb Chain'],
  },
  {
    id: 'aur-002',
    slug: 'lakshmi-temple-gold-necklace',
    name: 'Lakshmi Temple Gold Necklace',
    category: 'gold',
    isWedding: true,
    jewelleryCategory: 'necklace',
    subcategory: 'Temple Necklace',
    jewelleryType: 'Temple Necklace',
    material: 'Gold',
    purity: '22K Gold',
    collections: ['gold-jewellery', 'bridal-collection', 'new-arrivals'],
    price: 425000,
    weightGrams: 46.8,
    metalValue: 324000,
    stoneValue: 34500,
    makingCharges: 54121,
    certification: 'Placeholder: Hallmark Spec (Demo Data)',
    huid: 'DEMO-SIG-0002',
    tag: 'New Arrival',
    popularity: 95,
    isDemoData: true,
    image: '/src/assets/images/gold_temple_necklace_1798168161214.jpg',
    imageStyle: { position: '42% 48%', scale: 1 },
    imageSlot: 'PROD_02_TEMPLE_NECKLACE',
    artDirection:
      '4:3 studio shot on dark travertine highlighting hand-engraved Lakshmi motif, ruby cabochons, and matching bell jhumkas.',
    shortDescription:
      'Sculpted 22K antique temple haar with carved floral relief, ruby-hue cabochons, and bell jhumkas.',
    story:
      'Inspired by Chola-era bronze iconography, every link carries a warm heritage patina so it glows softly under candlelight and daylight alike. Sample specs shown as demo data.',
    specifications: [
      'Demo gross weight: 46.8 g',
      'Cabochon ruby-tone accents',
      'Includes coordinated temple bell jhumka pair',
      'Placeholder SKU DEMO-SIG-0002',
    ],
    variants: ['18 in Standard Drape', '20 in Mid-Length'],
  },
  {
    id: 'aur-011',
    slug: 'maharaja-sherwani-brooch-set',
    name: 'Maharaja Emerald Brooch & Cufflinks',
    category: 'groom',
    isWedding: true,
    jewelleryCategory: 'sets',
    subcategory: 'Wedding Sets',
    jewelleryType: 'Groom Accessory Set',
    material: 'Gold',
    purity: '18K Gold',
    collections: ['gold-jewellery', 'mens-jewellery', 'bridal-collection'],
    price: 342000,
    weightGrams: 24.8,
    metalValue: 164000,
    stoneValue: 128000,
    makingCharges: 40039,
    certification: 'Placeholder: 18K Spec (Demo Data)',
    huid: 'DEMO-SIG-0011',
    tag: 'Wedding Edit',
    popularity: 88,
    isDemoData: true,
    image: '/src/assets/images/wedding_couple_suite_1798169101762.jpg',
    imageStyle: { position: '84% 52%', scale: 1.85 },
    imageSlot: 'PROD_11_GROOM_BROOCH',
    artDirection:
      '4:3 close-up of royal emerald-and-polki sherwani brooch, matching square cufflinks, and pearl sarpech on espresso velvet.',
    shortDescription:
      'Sculpted 18K gold sherwani brooch inlaid with emerald-tone stones and pearls, accompanied by matching cufflinks.',
    story:
      'Designed as the finishing signature for ivory, emerald, or midnight-blue bandhgalas and sherwanis. Displayed with demo showroom values.',
    specifications: [
      'Demo gross weight: 24.8 g (brooch + cufflink pair)',
      'Reinforced double-spring sherwani pin back',
      'Placeholder SKU DEMO-SIG-0011',
      'Final stone grading available upon live viewing',
    ],
    variants: ['Emerald & Pearl', 'Brooch + Sarpech Upgrade'],
  },
  {
    id: 'aur-003',
    slug: 'solitaire-diamond-engagement-ring',
    name: 'Solitaire Diamond Engagement Ring',
    category: 'diamond',
    isWedding: true,
    jewelleryCategory: 'rings',
    subcategory: 'Engagement Rings',
    jewelleryType: 'Engagement Ring',
    material: 'Diamond',
    purity: '18K Gold',
    collections: ['diamond-jewellery', 'bridal-collection', 'best-sellers'],
    price: 189000,
    weightGrams: 4.4,
    metalValue: 26500,
    stoneValue: 138500,
    makingCharges: 18495,
    certification: 'Placeholder: Lab Diamond Grading Spec (Demo Data)',
    huid: 'DEMO-SIG-0003',
    tag: 'Best Seller',
    popularity: 97,
    isDemoData: true,
    image: '/src/assets/images/diamond_solitaire_halo_1798168161850.jpg',
    imageStyle: { position: '22% 62%', scale: 1.55 },
    imageSlot: 'PROD_03_SOLITAIRE_RING',
    artDirection:
      '4:3 macro photograph of cushion-cut solitaire diamond in slim 18K yellow gold cathedral shank with white gold claw prongs.',
    shortDescription:
      'Cushion-cut solitaire suspended in slim white-gold claws on an 18K yellow gold band.',
    story:
      'Engineered to sit flush beside an eternity band, this signature solitaire maximizes light return from every angle. Shown as demo catalog data.',
    specifications: [
      'Demo centre stone: 0.72 ct Cushion Brilliant (placeholder)',
      'Demo net 18K gold weight: 4.4 g',
      'Low-profile comfort-fit inner shank',
      'Placeholder SKU DEMO-SIG-0003',
    ],
    variants: ['18K Yellow Gold', '18K White Gold', '18K Rose Gold'],
  },
  {
    id: 'aur-014',
    slug: 'black-bead-diamond-mangalsutra',
    name: 'Black Bead Diamond Mangalsutra',
    category: 'gold',
    isWedding: true,
    jewelleryCategory: 'mangalsutra',
    subcategory: 'Diamond',
    jewelleryType: 'Diamond Mangalsutra',
    material: 'Diamond',
    purity: '22K Gold',
    collections: ['diamond-jewellery', 'gold-jewellery', 'daily-wear', 'best-sellers'],
    price: 134500,
    compareAtPrice: 149000,
    weightGrams: 16.4,
    metalValue: 74500,
    stoneValue: 39800,
    makingCharges: 16283,
    certification: 'Placeholder: Hallmark & Diamond Spec (Demo Data)',
    huid: 'DEMO-SIG-0014',
    tag: 'Best Seller',
    popularity: 96,
    isDemoData: true,
    image: '/src/assets/images/gold_mangalsutra_modern_1798169100093.jpg',
    imageStyle: { position: 'center center', scale: 1 },
    imageSlot: 'PROD_14_MANGALSUTRA',
    artDirection:
      '4:3 studio photograph of double-strand black-bead 22K gold mangalsutra with marquise diamond floral pendant and matching studs on dark travertine.',
    shortDescription:
      'Double-strand black-bead mangalsutra featuring a marquise-diamond lotus pendant and matching studs.',
    story:
      'Balanced for effortless everyday grace as well as festive occasions, pairing matte black beads with floral diamond accents. Displayed as demo data.',
    specifications: [
      'Demo gross weight: 16.4 g · Length 18 in with extender',
      'Includes matching floral diamond stud earrings',
      'Hand-knotted double black-bead gold chain',
      'Placeholder SKU DEMO-SIG-0014',
    ],
    variants: ['18 in Chain + Studs', '20 in Chain + Studs'],
  },
  {
    id: 'aur-004',
    slug: 'kundan-bridal-chandbali-earrings',
    name: 'Kundan Bridal Chandbali Earrings',
    category: 'bridal',
    isWedding: true,
    jewelleryCategory: 'earrings',
    subcategory: 'Chandbali',
    jewelleryType: 'Chandbali',
    material: 'Gold',
    purity: '22K Gold',
    collections: ['gold-jewellery', 'bridal-collection', 'new-arrivals'],
    price: 289000,
    weightGrams: 31.5,
    metalValue: 194000,
    stoneValue: 52500,
    makingCharges: 34083,
    certification: 'Placeholder: Hallmark & Polki Spec (Demo Data)',
    huid: 'DEMO-SIG-0004',
    tag: 'New Arrival',
    popularity: 93,
    isDemoData: true,
    image: '/src/assets/images/bridal_kundan_chandbali_1798168162738.jpg',
    imageStyle: { position: 'center 42%', scale: 1 },
    imageSlot: 'PROD_04_KUNDAN_CHANDBALI',
    artDirection:
      '4:3 still life of crescent polki chandbalis suspended with pear-cut green emerald drops and fine seed-pearl fringe.',
    shortDescription:
      'Crescent moon polki chandbalis finished with faceted emerald-tone drops and delicate pearl tassels.',
    story:
      'Weight-balanced for all-day bridal comfort with soft pearl fringes that shimmer gracefully with every turn. Shown with placeholder specifications.',
    specifications: [
      'Demo gross weight: 31.5 g (pair) · Drop length 78 mm',
      'Includes detachable pearl ear-support chains (kanoti)',
      'Placeholder SKU DEMO-SIG-0004',
      'Demo data pricing — confirm in store',
    ],
    variants: ['Emerald Drop', 'Ruby Drop'],
  },
  {
    id: 'aur-005',
    slug: 'emerald-diamond-drop-necklace-set',
    name: 'Emerald Diamond Drop Necklace Set',
    category: 'diamond',
    isWedding: true,
    jewelleryCategory: 'sets',
    subcategory: 'Necklace Sets',
    jewelleryType: 'Necklace Set',
    material: 'Diamond',
    purity: '18K Gold',
    collections: ['diamond-jewellery', 'bridal-collection', 'best-sellers'],
    price: 1385000,
    weightGrams: 54.2,
    metalValue: 336000,
    stoneValue: 868000,
    makingCharges: 140660,
    certification: 'Placeholder: Lab Grading Spec (Demo Data)',
    huid: 'DEMO-SIG-0005',
    tag: 'Heirloom',
    popularity: 95,
    isDemoData: true,
    image: '/src/assets/images/emerald_diamond_parure_1798168161459.jpg',
    imageStyle: { position: 'center 44%', scale: 1 },
    imageSlot: 'PROD_05_EMERALD_PARURE',
    artDirection:
      '4:3 museum lighting photograph of emerald pear-drop and pavé diamond articulated necklace set with chandelier earrings.',
    shortDescription:
      'Architectural 18K gold collar set with brilliant diamond styling and pear-cut emerald-tone drops.',
    story:
      'A collector-grade parure concept crafted for reception evenings and black-tie galas. Demo data shown for layout demonstration.',
    specifications: [
      'Demo gross weight: 54.2 g (necklace + earrings)',
      'Includes matching articulated chandelier earrings',
      'Placeholder SKU DEMO-SIG-0005',
      'Replace with certified lab dossiers before live sale',
    ],
    variants: ['18K Yellow & White Gold', '18K All White Gold'],
  },
  {
    id: 'aur-006',
    slug: 'halo-eternity-diamond-band',
    name: 'Pavé Diamond Eternity Band',
    category: 'diamond',
    jewelleryCategory: 'rings',
    subcategory: 'Diamond Rings',
    jewelleryType: 'Diamond Ring',
    material: 'Diamond',
    purity: '18K Gold',
    collections: ['diamond-jewellery', 'daily-wear', 'best-sellers'],
    price: 98500,
    compareAtPrice: 112000,
    weightGrams: 2.9,
    metalValue: 18500,
    stoneValue: 64200,
    makingCharges: 12931,
    certification: 'Placeholder: Diamond Spec (Demo Data)',
    huid: 'DEMO-SIG-0006',
    tag: 'Best Seller',
    popularity: 94,
    isDemoData: true,
    image: '/src/assets/images/diamond_solitaire_halo_1798168161850.jpg',
    imageStyle: { position: '86% 48%', scale: 1.85 },
    imageSlot: 'PROD_06_ETERNITY_BAND',
    artDirection:
      '4:3 macro tight shot of slim micro-pavé diamond eternity band in 18K yellow gold resting on dark velvet.',
    shortDescription:
      'Continuous French-pavé circle of matched round stones designed for stacking or wedding vows.',
    story:
      'Delivers uninterrupted brilliance while staying silky-smooth against neighbouring rings. Placeholder demo specification displayed.',
    specifications: [
      'Demo gross weight: 2.9 g · Band width 2.1 mm',
      'Available in Indian ring sizes 8 to 18',
      'Placeholder SKU DEMO-SIG-0006',
      'Confirm final carat details in showroom',
    ],
    variants: ['Size 10', 'Size 12', 'Size 14', 'Size 16'],
  },
  {
    id: 'aur-007',
    slug: 'jhumka-gold-earrings',
    name: 'Antique Temple Jhumka Earrings',
    category: 'gold',
    jewelleryCategory: 'earrings',
    subcategory: 'Jhumka',
    jewelleryType: 'Jhumka',
    material: 'Gold',
    purity: '22K Gold',
    collections: ['gold-jewellery', 'daily-wear', 'best-sellers'],
    price: 112400,
    weightGrams: 13.6,
    metalValue: 88200,
    stoneValue: 6400,
    makingCharges: 14526,
    certification: 'Placeholder: Hallmark Spec (Demo Data)',
    huid: 'DEMO-SIG-0007',
    tag: 'Best Seller',
    popularity: 96,
    isDemoData: true,
    image: '/src/assets/images/gold_temple_necklace_1798168161214.jpg',
    imageStyle: { position: '94% 86%', scale: 2.25 },
    imageSlot: 'PROD_07_GOLD_JHUMKA',
    artDirection:
      '4:3 close studio shot of carved 22K antique gold bell jhumkas with tiny hanging gold ghungroo beads and ruby stud.',
    shortDescription:
      'Hand-granulated 22K gold bell jhumkas crowned with cabochon accents and golden droplets.',
    story:
      'Lightweight enough for festive evenings yet richly sculpted with traditional filigree domes. Shown with demo pricing and weight.',
    specifications: [
      'Demo gross weight: 13.6 g (pair) · Height 42 mm',
      'Wide screw-back post for secure festive wear',
      'Antique satin-matte gold finish',
      'Placeholder SKU DEMO-SIG-0007',
    ],
    variants: ['Antique Matte Finish', 'High-Polish 22K Gold'],
  },
  {
    id: 'aur-008',
    slug: 'sculpted-sterling-silver-cuff',
    name: 'Sculpted Twisted Silver Cuff',
    category: 'silver',
    jewelleryCategory: 'bracelets',
    subcategory: 'Silver Bracelets',
    jewelleryType: 'Silver Bracelet',
    material: 'Silver',
    purity: '925 Sterling Silver',
    collections: ['silver-jewellery', 'daily-wear', 'new-arrivals'],
    price: 14800,
    compareAtPrice: 17500,
    weightGrams: 34.0,
    metalValue: 6800,
    stoneValue: 0,
    makingCharges: 7569,
    certification: 'Placeholder: 925 Sterling Spec (Demo Data)',
    huid: 'DEMO-SIG-0008',
    tag: 'New Arrival',
    popularity: 90,
    isDemoData: true,
    image: '/src/assets/images/silver_heirloom_collection_1798168162513.jpg',
    imageStyle: { position: '18% 22%', scale: 1.75 },
    imageSlot: 'PROD_08_SILVER_CUFF',
    artDirection:
      '4:3 cool-lit minimalist studio macro of a sculptural hand-twisted 925 sterling silver open bangle cuff on dark slate.',
    shortDescription:
      'Fluid hand-twisted 925 sterling silver open cuff finished with a protective anti-tarnish gleam.',
    story:
      'The twisted ribbon silhouette catches ambient light cleanly from morning meetings to evening dinners. Demo catalog entry.',
    specifications: [
      'Demo sterling silver weight: 34.0 g',
      'Adjustable open-cuff diameter (fits 54–62 mm wrists)',
      'Placeholder SKU DEMO-SIG-0008',
      'Includes cotton-lined pouch concept',
    ],
    variants: ['High-Polish Rhodium', 'Soft Brushed Satin'],
  },
  {
    id: 'aur-009',
    slug: 'filigree-artisan-silver-set',
    name: 'Filigree Ring & Layered Chain Set',
    category: 'silver',
    jewelleryCategory: 'sets',
    subcategory: 'Party Wear Sets',
    jewelleryType: 'Silver Set',
    material: 'Silver',
    purity: '925 Sterling Silver',
    collections: ['silver-jewellery', 'daily-wear', 'best-sellers'],
    price: 9400,
    weightGrams: 18.2,
    metalValue: 3800,
    stoneValue: 0,
    makingCharges: 5326,
    certification: 'Placeholder: 925 Sterling Spec (Demo Data)',
    huid: 'DEMO-SIG-0009',
    tag: 'Best Seller',
    popularity: 89,
    isDemoData: true,
    image: '/src/assets/images/silver_heirloom_collection_1798168162513.jpg',
    imageStyle: { position: '92% 72%', scale: 1.8 },
    imageSlot: 'PROD_09_SILVER_SET',
    artDirection:
      '4:3 dark slate flat-lay of oxidized filigree silver ring paired with delicate layered silver chain and charm anklet.',
    shortDescription:
      'Delicate layered sterling chain with hammered disc pendant, paired with an oxidized heirloom anklet.',
    story:
      'Crafted for effortless everyday layering, bridging contemporary minimalism with classic Indian metalwork. Placeholder demo data.',
    specifications: [
      'Demo sterling silver weight: 18.2 g',
      'Chain length: 16 in + 2 in extender clasp',
      'Anklet length: 9.5 in with adjustable jump rings',
      'Placeholder SKU DEMO-SIG-0009',
    ],
    variants: ['Layered Chain + Anklet', 'With Filigree Ring'],
  },
];

export const CATALOG: Product[] = [
  ...SIGNATURE_PRODUCTS,
  ...generateExtendedShowroomProducts(),
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'bis-hallmark-guide',
    category: 'Buying Guide',
    date: '28 November 2026',
    readTime: '5 min read',
    title: 'How to Check the BIS Hallmark on Gold Jewellery',
    excerpt:
      'A clear, three-step guide to verifying purity grades and the laser-etched 6-digit HUID code before investing in fine gold.',
    image: '/src/assets/images/gold_temple_necklace_1798168161214.jpg',
    imageAlt: '22K antique temple gold necklace resting on dark stone',
    paragraphs: [
      'Every piece of gold jewellery sold by Aurelia Jewels carries an official Bureau of Indian Standards (BIS) hallmark alongside a unique 6-character alphanumeric Hallmark Unique Identification (HUID) number.',
      'Begin by examining the inside of a ring shank, bangle rim, or necklace clasp under natural light. Look for three crisp laser-etched marks: the triangular BIS logo, the purity grade (916 for 22K gold or 750 for 18K gold), and the 6-digit HUID code.',
      'Open the official BIS Care app on your phone and enter the HUID under Verify HUID. Within seconds you will see the jeweller registration number, assaying centre details, article category, purity, and hallmarking date.',
    ],
    keyTakeaways: [
      '916 certifies 22K gold (91.6% pure); 750 certifies 18K gold ideal for diamond settings.',
      'Every individual piece has its own distinct HUID—even two identical designs never share a code.',
      'Always keep your original invoice alongside the HUID record for future exchange or valuation.',
    ],
  },
  {
    id: 'gold-necklace-trends-2026',
    category: 'Style Notes',
    date: '12 November 2026',
    readTime: '6 min read',
    title: 'Bride & Groom Jewellery Pairing Guide for 2026',
    excerpt:
      'How modern couples coordinate polki chokers, pearl rani haars, royal groom kanthas, and emerald brooches across every wedding function.',
    image: '/src/assets/images/wedding_couple_suite_1798169101762.jpg',
    imageAlt: 'Coordinated bride and groom wedding jewellery suite on antique bronze tray',
    paragraphs: [
      'Modern Indian weddings celebrate cohesive visual storytelling. Rather than styling the bride and groom independently, couples now anchor both looks around a shared metal finish and gemstone echo.',
      'Pair a bridal kundan choker edged with deep ruby teardrops alongside a groom’s pearl kantha finished with a subtle Zambian emerald clasp and matching sherwani brooch for effortless royal contrast.',
      'Convertible bridal layering remains our most requested bespoke commission: pairing a close-fitting polki choker with a detachable multi-strand pearl rani haar so every piece lives comfortably beyond the wedding day.',
    ],
    keyTakeaways: [
      'Coordinate antique matte 22K gold finishes across both bride and groom ensembles.',
      'Match groom kalgi height and kantha drape length to the exact sherwani neckline.',
      'Always request net gold weight alongside stone carat details for transparent valuation.',
    ],
  },
  {
    id: 'diamond-4cs-explained',
    category: 'Gemology',
    date: '30 October 2026',
    readTime: '7 min read',
    title: 'Choosing Certified Diamond Rings: The 4Cs Explained',
    excerpt:
      'Cut, colour, clarity, and carat distilled into practical buying advice so you compare natural diamonds with complete confidence.',
    image: '/src/assets/images/diamond_solitaire_halo_1798168161850.jpg',
    imageAlt: 'Cushion-cut solitaire diamond ring with eternity band on black velvet',
    paragraphs: [
      'When two diamonds share the exact same carat weight, their beauty can still differ dramatically. Cut governs how effectively facets capture and return white light—making it the single most impactful choice for fire and brilliance.',
      'For timeless yellow gold solitaires, D–F colourless grades offer razor-sharp contrast, while VVS2 to VS1 clarity delivers eye-clean sparkle without paying an unnecessary premium for microscopic inclusions invisible outside 10x magnification.',
      'Every Aurelia diamond solitaire and bridal set above 0.20 ct includes an independent GIA or IGI laboratory dossier matching the microscopic serial number inscribed along the diamond girdle.',
    ],
    keyTakeaways: [
      'Prioritise Excellent or Ideal cut proportions before chasing a higher carat weight.',
      'Pair E–F colour diamonds with slim white-gold or platinum claws to keep the stone crisp.',
      'Verify that the certificate number matches the laser inscription on your diamond girdle.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-hallmark',
    question: 'Are product hallmark codes shown here real?',
    answer:
      'No — this is a demo storefront. Every HUID code (for example DEMO-SIG-0001) and purity label is a clearly marked placeholder intended to be replaced with verified live BIS hallmark records before production launch.',
  },
  {
    id: 'faq-wedding',
    question: 'Do you design matched bridal and groom wedding sets?',
    answer:
      'Yes. Our Wedding Collection pairs bridal rani haars, polki chokers, bangles, and mangalsutras with groom kanthas, kalgi turban ornaments, sherwani brooches, cufflinks, and heavy gold-tone kadas shown with illustrative demo data.',
  },
  {
    id: 'faq-diamonds',
    question: 'How are diamond certificates handled on this demo site?',
    answer:
      'Product entries include placeholder certificate fields (Demo Data) rather than fake lab numbers. Replace those slots with verified third-party grading dossiers when connecting live store inventory.',
  },
  {
    id: 'faq-pricing',
    question: 'How is the final price of a piece calculated?',
    answer:
      'Every product detail view demonstrates a transparent breakup separating illustrative metal value, gemstone cost, making charges, and 3% GST. All ₹ amounts shown are demo catalog figures.',
  },
  {
    id: 'faq-shipping',
    question: 'Is delivery free, insured, and safe across India?',
    answer:
      'Shipping and insurance notes displayed in this storefront are demo policy templates ready to be customized with your carrier, delivery timelines, and terms.',
  },
];

export const POLICIES: Record<PolicyDocument['id'], PolicyDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We collect only the contact and delivery details necessary to fulfil your fine jewellery orders, verify insured courier handovers, and schedule private salon or video consultations.',
      },
      {
        heading: 'Security & Confidentiality',
        body: 'Your personal details and order records are never sold or leased to third parties. All consultation requests remain confidential with our showroom concierge (placeholder policy template).',
      },
    ],
  },
  returns: {
    id: 'returns',
    title: '15-Day Return & Lifetime Exchange',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: '15-Day Easy Returns',
        body: 'Unworn pieces returned in original sealed condition with their BIS hallmark tag, IGI/GIA dossier, and invoice qualify for a full refund within 15 days of insured delivery.',
      },
      {
        heading: 'Lifetime Exchange & Buyback',
        body: 'Aurelia gold jewellery is eligible for lifetime exchange at 100% of the prevailing 22K/18K gold value, and certified diamonds at 90% of current appraised value, with no hidden deductions.',
      },
    ],
  },
  shipping: {
    id: 'shipping',
    title: 'Complimentary Insured Shipping',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: 'Armoured Delivery Across India',
        body: 'Ready-to-ship pieces dispatch within 3 to 5 business days in discreet, tamper-evident packaging. Bespoke bridal and groom commissions typically require 2 to 4 weeks for finishing and hallmarking.',
      },
      {
        heading: 'Transit Insurance & Verification',
        body: 'Aurelia Jewels assumes 100% transit liability until the parcel is signed for with OTP verification by the named recipient.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms & Conditions',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: 'Handcrafted Variations',
        body: 'Because each ornament is individually handcrafted by master karigars, actual net metal weights may vary by ±0.3 g. Any minor weight difference is transparently adjusted on your final GST invoice.',
      },
      {
        heading: 'Certification Guarantee',
        body: 'All purity claims correspond to BIS hallmarking standards and original third-party gemological laboratory reports delivered alongside your purchase.',
      },
    ],
  },
};

export const ATELIER_PILLARS = [
  {
    id: 'hallmark',
    label: 'BIS Hallmark',
    eyebrow: 'Assayed Purity',
    title: 'Every gram verified by a laser-etched HUID.',
    description:
      'Every gold piece carries a 6-character Hallmark Unique Identification number linked directly to the Bureau of Indian Standards registry so authenticity is never taken on faith.',
    points: [
      '22K (916) pure yellow gold for bridal, groom, and temple ornaments',
      '18K (750) structural alloys engineered to hold diamonds securely',
      'Instant verification anytime via the official BIS Care app',
    ],
  },
  {
    id: 'diamonds',
    label: 'Diamond 4Cs',
    eyebrow: 'Gemology Template',
    title: 'Clear slots ready for verified diamond dossiers.',
    description:
      'Each diamond item includes dedicated fields for cut, colour, clarity, carat, and laboratory report links—currently populated with clearly marked Demo Data placeholders.',
    points: [
      'Dedicated SKU & grading dossier slot on every product detail view',
      'Balanced visual styling across solitaire rings and bridal sets',
      'Swap placeholder notes with real certificates when inventory goes live',
    ],
  },
  {
    id: 'pricing',
    label: 'Price Breakup',
    eyebrow: 'Full Transparency',
    title: 'Know the exact value of metal, stones, and craft.',
    description:
      'Fine jewellery should never hide behind opaque pricing. Every Aurelia product detail view separates illustrative metal value, gemstone cost, making charges, and 3% GST clearly.',
    points: [
      'Itemized demo breakup displayed before you add to bag',
      'Placeholder insured-delivery notice ready for live policy',
      'Driven from one single structured product array for easy updates',
    ],
  },
  {
    id: 'bridal',
    label: 'Wedding Styling',
    eyebrow: 'Private Atelier',
    title: 'Guided consultations for both bride and groom.',
    description:
      'Work directly with a wedding stylist at your showroom (placeholder location) or over private video call to curate coordinated trousseau sets, kalgis, kanthas, and family heirlooms.',
    points: [
      'Complimentary video or in-salon couple styling session template',
      'Custom stone drops, lengths, and matching wedding party sets',
      'Dedicated booking modal wired with form validation',
    ],
  },
];
