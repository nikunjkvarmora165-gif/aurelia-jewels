import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG } from '../data/catalog';
import {
  HERO_EDITIONS,
  ENSEMBLE_MODES,
  getDefaultEnsemble,
  getSlotOptions,
  calculateEnsembleSummary,
} from './ensemble';

test('HERO_EDITIONS starts with Noir Couture & Diamonds and resolves valid featured products', () => {
  assert.equal(HERO_EDITIONS.length, 2);
  assert.equal(HERO_EDITIONS[0].id, 'noir');
  for (const edition of HERO_EDITIONS) {
    const featured = CATALOG.find((item) => item.slug === edition.featuredSlug);
    assert.ok(featured, `Missing featured product for edition ${edition.id}: ${edition.featuredSlug}`);
  }
});

test('both ensemble modes populate all 5 slots from the real CATALOG', () => {
  for (const mode of ENSEMBLE_MODES) {
    const defaults = getDefaultEnsemble(CATALOG, mode.id);
    for (const slot of mode.slots) {
      assert.ok(defaults[slot.id], `Missing default piece for ${mode.id}/${slot.id}`);
      const options = getSlotOptions(CATALOG, mode.id, slot.id, 4);
      assert.ok(options.length >= 2, `Expected at least 2 options for ${mode.id}/${slot.id}`);
    }
  }
});

test('calculateEnsembleSummary accurately sums weight, price, and included 3% GST', () => {
  const defaults = getDefaultEnsemble(CATALOG, 'noir-diamonds');
  const initialPieces = Object.values(defaults);
  const initialSummary = calculateEnsembleSummary(initialPieces);

  assert.equal(initialSummary.itemCount, 5);
  assert.ok(initialSummary.totalWeightGrams > 0);
  assert.ok(initialSummary.totalPriceINR > 0);
  assert.equal(initialSummary.baseValueINR + initialSummary.estimatedGstINR, initialSummary.totalPriceINR);

  const ringOptions = getSlotOptions(CATALOG, 'noir-diamonds', 'ring', 4);
  const alternateRing = ringOptions.find((p) => p.id !== defaults.ring?.id);
  assert.ok(alternateRing);

  const swappedSummary = calculateEnsembleSummary(
    Object.values({ ...defaults, ring: alternateRing })
  );
  assert.equal(
    swappedSummary.totalPriceINR,
    initialSummary.totalPriceINR - (defaults.ring?.price ?? 0) + alternateRing.price
  );
});
