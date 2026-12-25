import type {
  CategoryId,
  JewelleryCategoryId,
  MainCollectionId,
  MaterialType,
  Product,
} from '../data/catalog';

export type SortOption =
  | 'featured'
  | 'popularity'
  | 'price-asc'
  | 'price-desc'
  | 'weight-desc'
  | 'newest';

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
}

export interface PriceBreakup {
  metalValue: number;
  stoneValue: number;
  makingCharges: number;
  subtotalExGst: number;
  gstAmount: number;
  total: number;
}

export interface CheckoutFormInput {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: 'upi' | 'card' | 'bank' | 'cod';
}

export interface AppointmentFormInput {
  mode: 'salon' | 'video';
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  collectionInterest: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface ShowroomFilterOptions {
  jewelleryCategory?: 'all' | JewelleryCategoryId | 'saved';
  subcategory?: string;
  collection?: 'all' | MainCollectionId;
  material?: 'all' | MaterialType;
  minPrice?: number;
  maxPrice?: number | null;
  query?: string;
  sort?: SortOption;
  wishlistIds?: string[];
}

/** Formats a numeric amount into Indian Rupee numbering (e.g. ₹11,25,000) */
export function formatINR(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safeAmount);
}

/** Computes transparent GST (3%) jewelry price breakup reconciled to listed price */
export function calculatePriceBreakup(
  product: Pick<Product, 'price' | 'metalValue' | 'stoneValue' | 'makingCharges'>
): PriceBreakup {
  const total = Math.max(0, Math.round(product.price));
  const subtotalExGst =
    product.metalValue + product.stoneValue + product.makingCharges;
  const gstAmount = Math.max(0, total - subtotalExGst);

  return {
    metalValue: product.metalValue,
    stoneValue: product.stoneValue,
    makingCharges: product.makingCharges,
    subtotalExGst,
    gstAmount,
    total,
  };
}

/** Multi-facet showroom filter supporting category, subcategory, collection, material, ₹ price range, search, and sort */
export function filterAndSortShowroomProducts(
  products: Product[],
  options: ShowroomFilterOptions
): Product[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const wishlistIds = options.wishlistIds ?? [];
  const minPrice = options.minPrice ?? 0;
  const maxPrice = options.maxPrice ?? null;

  const filtered = products.filter((item) => {
    if (
      options.jewelleryCategory === 'saved' &&
      !wishlistIds.includes(item.id)
    ) {
      return false;
    }

    if (
      options.jewelleryCategory &&
      options.jewelleryCategory !== 'all' &&
      options.jewelleryCategory !== 'saved' &&
      item.jewelleryCategory !== options.jewelleryCategory
    ) {
      return false;
    }

    if (
      options.subcategory &&
      options.subcategory !== 'all' &&
      item.subcategory !== options.subcategory
    ) {
      return false;
    }

    if (
      options.collection &&
      options.collection !== 'all' &&
      !item.collections.includes(options.collection)
    ) {
      return false;
    }

    if (
      options.material &&
      options.material !== 'all' &&
      item.material !== options.material
    ) {
      return false;
    }

    if (item.price < minPrice) return false;
    if (maxPrice !== null && item.price > maxPrice) return false;

    if (!normalizedQuery) return true;

    const haystack = [
      item.name,
      item.category,
      item.jewelleryCategory,
      item.subcategory,
      item.jewelleryType,
      item.material,
      item.purity,
      item.shortDescription,
      item.certification,
      ...item.collections,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  switch (options.sort ?? 'popularity') {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'weight-desc':
      sorted.sort((a, b) => b.weightGrams - a.weightGrams);
      break;
    case 'newest':
      sorted.sort((a, b) => {
        const aNew = a.collections.includes('new-arrivals') ? 1 : 0;
        const bNew = b.collections.includes('new-arrivals') ? 1 : 0;
        return bNew - aNew || b.popularity - a.popularity;
      });
      break;
    case 'popularity':
      sorted.sort((a, b) => b.popularity - a.popularity);
      break;
    case 'featured':
    default:
      break;
  }

  return sorted;
}

/** Filters catalog by legacy category, wishlist state, and search query, then sorts deterministically */
export function filterAndSortProducts(
  products: Product[],
  options: {
    category: CategoryId;
    query: string;
    sort: SortOption;
    wishlistIds: string[];
  }
): Product[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const filtered = products.filter((item) => {
    if (options.category === 'saved' && !options.wishlistIds.includes(item.id)) {
      return false;
    }
    if (options.category === 'wedding') {
      if (!item.isWedding && item.category !== 'wedding') {
        return false;
      }
    } else if (
      options.category !== 'all' &&
      options.category !== 'saved' &&
      item.category !== options.category
    ) {
      return false;
    }
    if (!normalizedQuery) return true;

    const haystack = [
      item.name,
      item.category,
      item.jewelleryCategory,
      item.subcategory,
      item.jewelleryType,
      item.material,
      item.purity,
      item.shortDescription,
      item.certification,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  switch (options.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'weight-desc':
      sorted.sort((a, b) => b.weightGrams - a.weightGrams);
      break;
    case 'popularity':
      sorted.sort((a, b) => b.popularity - a.popularity);
      break;
    case 'newest':
      sorted.sort((a, b) => {
        const aNew = a.collections.includes('new-arrivals') ? 1 : 0;
        const bNew = b.collections.includes('new-arrivals') ? 1 : 0;
        return bNew - aNew || b.popularity - a.popularity;
      });
      break;
    case 'featured':
    default:
      break;
  }

  return sorted;
}

/** Aggregates shopping bag items with transparent GST included calculation */
export function calculateCartSummary(items: CartItem[], catalog: Product[]) {
  let itemCount = 0;
  let totalInclusive = 0;
  let subtotalExGst = 0;
  let gstTotal = 0;

  const lines = items
    .map((entry) => {
      const product = catalog.find((p) => p.id === entry.productId);
      if (!product || entry.quantity <= 0) return null;

      const qty = Math.floor(entry.quantity);
      const breakup = calculatePriceBreakup(product);
      const lineTotal = product.price * qty;

      itemCount += qty;
      totalInclusive += lineTotal;
      subtotalExGst += breakup.subtotalExGst * qty;
      gstTotal += breakup.gstAmount * qty;

      return {
        ...entry,
        quantity: qty,
        product,
        lineTotal,
      };
    })
    .filter((line): line is NonNullable<typeof line> => line !== null);

  return {
    lines,
    itemCount,
    subtotalExGst,
    gstTotal,
    shippingCost: 0,
    totalInclusive,
  };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateCheckoutForm(input: CheckoutFormInput, totalInclusive: number): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const cleanPhone = input.phone.replace(/[^\d]/g, '');
  if (cleanPhone.length < 10 || cleanPhone.length > 13) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }
  if (!validateEmail(input.email)) {
    errors.email = 'Enter a valid email address for your invoice.';
  }
  if (input.address.trim().length < 8) {
    errors.address = 'Please enter your complete street address.';
  }
  if (input.city.trim().length < 2) {
    errors.city = 'Enter your city.';
  }
  if (!/^\d{6}$/.test(input.pincode.trim())) {
    errors.pincode = 'Enter a valid 6-digit Indian PIN code.';
  }
  if (input.paymentMethod === 'cod' && totalInclusive > 200000) {
    errors.paymentMethod = 'Cash on Delivery is available up to ₹2,00,000. Please choose UPI, Card, or Bank Transfer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAppointmentForm(input: AppointmentFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const cleanPhone = input.phone.replace(/[^\d]/g, '');
  if (cleanPhone.length < 10 || cleanPhone.length > 13) {
    errors.phone = 'Enter a valid phone or WhatsApp number.';
  }
  if (!validateEmail(input.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateOrderId(seed: number = Date.now()): string {
  const suffix = String(Math.abs(seed)).slice(-5).padStart(5, '0');
  return `AUR-2026-${suffix}`;
}
