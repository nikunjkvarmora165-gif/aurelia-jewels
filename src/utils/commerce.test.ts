import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG } from '../data/catalog';
import { JEWELLERY_CATEGORIES, MAIN_COLLECTIONS } from '../data/showroomData';
import {
  formatINR,
  calculatePriceBreakup,
  filterAndSortProducts,
  filterAndSortShowroomProducts,
  calculateCartSummary,
  validateCheckoutForm,
  validateAppointmentForm,
  validateEmail,
  generateOrderId,
} from './commerce';

test('formatINR formats Indian lakh and crore numbering correctly', () => {
  assert.equal(formatINR(1125000), '₹11,25,000');
  assert.equal(formatINR(98500), '₹98,500');
  assert.equal(formatINR(0), '₹0');
});

test('calculatePriceBreakup reconciles metal, stone, making, and 3% GST to product total', () => {
  for (const product of CATALOG) {
    const breakup = calculatePriceBreakup(product);
    assert.equal(breakup.subtotalExGst + breakup.gstAmount, product.price);
    assert.ok(breakup.gstAmount >= 0);
  }
});

test('filterAndSortProducts filters by category, wishlist, and search query', () => {
  const diamonds = filterAndSortProducts(CATALOG, {
    category: 'diamond',
    query: '',
    sort: 'featured',
    wishlistIds: [],
  });
  assert.ok(diamonds.length >= 2);
  assert.ok(diamonds.every((item) => item.category === 'diamond'));

  const groomPieces = filterAndSortProducts(CATALOG, {
    category: 'groom',
    query: '',
    sort: 'featured',
    wishlistIds: [],
  });
  assert.ok(groomPieces.length >= 3);
  assert.ok(groomPieces.every((item) => item.category === 'groom'));

  const weddingPieces = filterAndSortProducts(CATALOG, {
    category: 'wedding',
    query: '',
    sort: 'featured',
    wishlistIds: [],
  });
  assert.ok(weddingPieces.length >= 9);
  assert.ok(weddingPieces.every((item) => item.isWedding || item.category === 'wedding'));

  const solitaire = filterAndSortProducts(CATALOG, {
    category: 'all',
    query: 'solitaire',
    sort: 'featured',
    wishlistIds: [],
  });
  assert.ok(solitaire.length >= 1);
  assert.ok(solitaire.some((item) => item.slug === 'solitaire-diamond-engagement-ring'));

  const kalgi = filterAndSortProducts(CATALOG, {
    category: 'all',
    query: 'kalgi',
    sort: 'featured',
    wishlistIds: [],
  });
  assert.equal(kalgi.length, 1);
  assert.equal(kalgi[0].slug, 'royal-kundan-groom-kantha-kalgi');

  const savedOnly = filterAndSortProducts(CATALOG, {
    category: 'saved',
    query: '',
    sort: 'featured',
    wishlistIds: ['aur-001', 'aur-003'],
  });
  assert.equal(savedOnly.length, 2);

  const asc = filterAndSortProducts(CATALOG, {
    category: 'all',
    query: '',
    sort: 'price-asc',
    wishlistIds: [],
  });
  assert.ok(asc[0].price <= asc[asc.length - 1].price);
});

test('calculateCartSummary computes item counts and totals accurately', () => {
  const summary = calculateCartSummary(
    [
      { productId: 'aur-003', variant: '18K Yellow Gold', quantity: 2 },
      { productId: 'aur-008', variant: 'High-Polish Rhodium', quantity: 1 },
    ],
    CATALOG
  );

  assert.equal(summary.itemCount, 3);
  assert.equal(summary.shippingCost, 0);
  assert.equal(summary.totalInclusive, 189000 * 2 + 14800);
  assert.equal(summary.subtotalExGst + summary.gstTotal, summary.totalInclusive);
});

test('validateCheckoutForm catches missing fields and enforces COD ₹2,00,000 limit', () => {
  const invalid = validateCheckoutForm(
    {
      fullName: 'A',
      phone: '123',
      email: 'not-an-email',
      address: 'short',
      city: '',
      pincode: '4000',
      paymentMethod: 'cod',
    },
    350000
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.address);
  assert.ok(invalid.errors.city);
  assert.ok(invalid.errors.pincode);
  assert.ok(invalid.errors.paymentMethod);

  const valid = validateCheckoutForm(
    {
      fullName: 'Meera Kulkarni',
      phone: '9820123456',
      email: 'meera@example.com',
      address: '14 Marine Drive, Churchgate',
      city: 'Mumbai',
      pincode: '400020',
      paymentMethod: 'upi',
    },
    425000
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateAppointmentForm, validateEmail, and generateOrderId behave deterministically', () => {
  assert.equal(validateEmail('collector@aurelia.in'), true);
  assert.equal(validateEmail('bad@email'), false);

  const invalidAppt = validateAppointmentForm({
    mode: 'video',
    fullName: '',
    phone: '999',
    email: 'nope',
    preferredDate: '',
    collectionInterest: 'Bridal',
  });
  assert.equal(invalidAppt.valid, false);

  const validAppt = validateAppointmentForm({
    mode: 'salon',
    fullName: 'Ananya Mehta',
    phone: '9811122233',
    email: 'ananya@example.com',
    preferredDate: '2026-12-30',
    collectionInterest: 'Bridal',
  });
  assert.equal(validAppt.valid, true);

  assert.equal(generateOrderId(1700012345), 'AUR-2026-12345');
});

test('CATALOG has 20+ products in every jewellery category and unique IDs/slugs/names', () => {
  assert.ok(CATALOG.length >= 210);

  const ids = new Set<string>();
  const slugs = new Set<string>();
  const names = new Set<string>();

  for (const product of CATALOG) {
    assert.equal(ids.has(product.id), false, `Duplicate ID: ${product.id}`);
    assert.equal(slugs.has(product.slug), false, `Duplicate slug: ${product.slug}`);
    assert.equal(names.has(product.name), false, `Duplicate name: ${product.name}`);
    assert.equal(product.isDemoData, true);
    assert.ok(product.weightGrams > 0);
    assert.ok(product.price > 0);
    ids.add(product.id);
    slugs.add(product.slug);
    names.add(product.name);
  }

  for (const category of JEWELLERY_CATEGORIES) {
    const count = CATALOG.filter((p) => p.jewelleryCategory === category.id).length;
    assert.ok(
      count >= 20,
      `Expected >= 20 products in ${category.label}, got ${count}`
    );
  }

  for (const collection of MAIN_COLLECTIONS) {
    const count = CATALOG.filter((p) => p.collections.includes(collection.id)).length;
    assert.ok(
      count >= 15,
      `Expected >= 15 products in ${collection.label}, got ${count}`
    );
  }
});

test('filterAndSortShowroomProducts filters by category, subcategory, material, price range, collection, search, and popularity sort', () => {
  const jhumkas = filterAndSortShowroomProducts(CATALOG, {
    jewelleryCategory: 'earrings',
    subcategory: 'Jhumka',
  });
  assert.ok(jhumkas.length >= 4);
  assert.ok(jhumkas.every((p) => p.subcategory === 'Jhumka'));

  const silverUnder15k = filterAndSortShowroomProducts(CATALOG, {
    material: 'Silver',
    minPrice: 0,
    maxPrice: 15000,
    sort: 'price-asc',
  });
  assert.ok(silverUnder15k.length >= 10);
  assert.ok(silverUnder15k.every((p) => p.material === 'Silver' && p.price <= 15000));
  assert.ok(silverUnder15k[0].price <= silverUnder15k[silverUnder15k.length - 1].price);

  const popular = filterAndSortShowroomProducts(CATALOG, {
    collection: 'best-sellers',
    sort: 'popularity',
  });
  assert.ok(popular.length >= 20);
  assert.ok(popular[0].popularity >= popular[popular.length - 1].popularity);

  const payalSearch = filterAndSortShowroomProducts(CATALOG, {
    query: 'payal',
  });
  assert.ok(payalSearch.length >= 10);
});
