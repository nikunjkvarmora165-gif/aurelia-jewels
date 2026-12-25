import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG } from './catalog';
import {
  ROYAL_CAMPAIGNS,
  ROYAL_GALLERY_ITEMS,
  ROYAL_MUSE_IDENTITY,
  filterGalleryByCampaign,
  getCampaignById,
  resolveCampaignHotspots,
} from './royalMuse';

test('ROYAL_CAMPAIGNS defines the four distinct required royal campaigns', () => {
  assert.equal(ROYAL_CAMPAIGNS.length, 4);
  const ids = new Set(ROYAL_CAMPAIGNS.map((c) => c.id));
  assert.deepEqual(ids, new Set(['golden-queen', 'emerald-princess', 'bridal-queen', 'diamond-muse']));
  const images = new Set(ROYAL_CAMPAIGNS.map((c) => c.image));
  assert.equal(images.size, 4, 'Each campaign must have its own unique image asset');
  assert.equal(ROYAL_MUSE_IDENTITY.heroHeadline, 'THE ROYAL MUSE');
  assert.equal(ROYAL_MUSE_IDENTITY.heroSubheadline, 'Wear Your Royalty.');
});

test('every Shop Her Look hotspot has safe viewport coordinates and resolves to a real CATALOG product', () => {
  for (const campaign of ROYAL_CAMPAIGNS) {
    assert.ok(campaign.hotspots.length >= 4, `${campaign.title} should have at least 4 clickable jewellery items`);
    const resolved = resolveCampaignHotspots(campaign, CATALOG);
    assert.equal(
      resolved.length,
      campaign.hotspots.length,
      `All hotspots in ${campaign.title} must resolve to real products in CATALOG`
    );

    const hotspotIds = new Set<string>();
    for (const { hotspot, product } of resolved) {
      assert.ok(!hotspotIds.has(hotspot.id), `Duplicate hotspot id ${hotspot.id}`);
      hotspotIds.add(hotspot.id);
      assert.ok(hotspot.x >= 5 && hotspot.x <= 95, `${hotspot.id} x=${hotspot.x} out of safe bounds`);
      assert.ok(hotspot.y >= 5 && hotspot.y <= 95, `${hotspot.id} y=${hotspot.y} out of safe bounds`);
      assert.ok(product.price > 0, `${product.slug} must have valid INR price`);
    }
  }
});

test('getCampaignById and filterGalleryByCampaign return accurate slices', () => {
  const bridal = getCampaignById('bridal-queen');
  assert.equal(bridal.title, 'The Bridal Queen');

  const allItems = filterGalleryByCampaign(ROYAL_GALLERY_ITEMS, 'all');
  assert.equal(allItems.length, 6);

  const diamondItems = filterGalleryByCampaign(ROYAL_GALLERY_ITEMS, 'diamond-muse');
  assert.equal(diamondItems.length, 1);
  assert.equal(diamondItems[0].title, 'Noir Couture & Diamonds');

  const atelierItems = filterGalleryByCampaign(ROYAL_GALLERY_ITEMS, 'atelier');
  assert.equal(atelierItems.length, 1);
});
