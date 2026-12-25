import { useMemo, useState } from 'react';
import { ArrowRight, Eye, Maximize2, ShoppingBag } from 'lucide-react';
import type { MainCollectionId, Product } from '../data/catalog';
import {
  BEHIND_THE_CROWN_CHAPTERS,
  ROYAL_CAMPAIGNS,
  ROYAL_GALLERY_ITEMS,
  ROYAL_MUSE_IDENTITY,
  ROYAL_MUSE_MEDIA,
  filterGalleryByCampaign,
  getCampaignById,
  resolveCampaignHotspots,
  type RoyalCampaignId,
  type RoyalGalleryFilter,
} from '../data/royalMuse';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { formatINR } from '../utils/commerce';
import { JewelryImage } from './JewelryImage';
import { RoyalGalleryLightbox } from './RoyalGalleryLightbox';

interface RoyalMuseSectionProps {
  catalog: Product[];
  onViewProductDetails: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onOpenCollection: (collectionId: MainCollectionId) => void;
  onOpenAppointment: () => void;
}

const GALLERY_FILTERS: { id: RoyalGalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Plates' },
  { id: 'golden-queen', label: 'Golden Queen' },
  { id: 'emerald-princess', label: 'Emerald Princess' },
  { id: 'bridal-queen', label: 'Bridal Queen' },
  { id: 'diamond-muse', label: 'Diamond Muse' },
  { id: 'atelier', label: 'Atelier' },
];

export function RoyalMuseSection({
  catalog,
  onViewProductDetails,
  onAddToBag,
  onOpenCollection,
  onOpenAppointment,
}: RoyalMuseSectionProps) {
  const [activeCampaignId, setActiveCampaignId] =
    useState<RoyalCampaignId>('golden-queen');
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(
    ROYAL_CAMPAIGNS[0].hotspots[1]?.id ?? ROYAL_CAMPAIGNS[0].hotspots[0].id
  );
  const [galleryFilter, setGalleryFilter] = useState<RoyalGalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { ref: campaignsRef, isVisible: campaignsVisible } = useScrollReveal<HTMLElement>(0.08);

  const activeCampaign = useMemo(
    () => getCampaignById(activeCampaignId),
    [activeCampaignId]
  );

  const resolvedHotspots = useMemo(
    () => resolveCampaignHotspots(activeCampaign, catalog),
    [activeCampaign, catalog]
  );

  const selectedEntry = useMemo(() => {
    return (
      resolvedHotspots.find((entry) => entry.hotspot.id === selectedHotspotId) ??
      resolvedHotspots[0] ??
      null
    );
  }, [resolvedHotspots, selectedHotspotId]);

  const bridalCampaign = useMemo(
    () => getCampaignById('bridal-queen'),
    []
  );
  const bridalResolved = useMemo(
    () => resolveCampaignHotspots(bridalCampaign, catalog),
    [bridalCampaign, catalog]
  );

  const visibleGallery = useMemo(
    () => filterGalleryByCampaign(ROYAL_GALLERY_ITEMS, galleryFilter),
    [galleryFilter]
  );

  const jumpToShopLook = (campaignId: RoyalCampaignId) => {
    const campaign = getCampaignById(campaignId);
    setActiveCampaignId(campaignId);
    const defaultPin = campaign.hotspots[1]?.id ?? campaign.hotspots[0]?.id;
    if (defaultPin) setSelectedHotspotId(defaultPin);
    window.setTimeout(() => {
      document
        .getElementById('shop-her-look')
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  return (
    <div className="bg-[#0B0907]">
      {/* 1. Meet Our Muse */}
      <section
        id="meet-our-muse"
        className="border-b border-[#D1AD62]/15 bg-[#0F0C09] py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1360px] items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[12px] font-medium tracking-[0.22em] text-[#D1AD62] uppercase">
              {ROYAL_MUSE_IDENTITY.manifestoEyebrow}
            </p>
            <h2
              className="font-display mt-4 text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.08] font-normal text-[#F4EFE6]"
              style={{ textWrap: 'balance' }}
            >
              {ROYAL_MUSE_IDENTITY.manifestoHeading}
            </h2>
            <div className="hairline-gold my-6 h-px w-24" aria-hidden="true" />
            <p className="max-w-[56ch] text-[15px] leading-[1.75] text-[#C5B9A5]">
              {ROYAL_MUSE_IDENTITY.manifestoBody}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-[#F4EFE6]/12 pt-6">
              {ROYAL_MUSE_IDENTITY.identityTraits.map((trait) => (
                <div key={trait.label}>
                  <dt className="text-[11px] font-medium tracking-[0.16em] text-[#D1AD62] uppercase">
                    {trait.label}
                  </dt>
                  <dd className="font-display mt-1 text-[21px] text-[#F4EFE6]">
                    {trait.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-7 border-t border-[#F4EFE6]/10 pt-5 text-[12.5px] leading-relaxed text-[#9C907D]">
              {ROYAL_MUSE_IDENTITY.transparencyNote}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => jumpToShopLook('golden-queen')}
                className="btn-gold-shimmer inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-6 text-[12.5px] font-semibold tracking-[0.08em]"
              >
                <span>Shop Her Look</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#behind-the-crown"
                className="inline-flex h-11 items-center whitespace-nowrap px-2 text-[13px] font-medium text-[#E8CF93] underline decoration-[#D1AD62]/45 underline-offset-4 transition-colors hover:text-[#F4EFE6]"
              >
                Read Behind The Crown
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid h-full grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-[#D1AD62]/25 bg-[#16120D]">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <JewelryImage
                    src={ROYAL_MUSE_MEDIA.goldenQueen}
                    alt="The Royal Muse in ivory silk and 22K gold"
                    title="The Golden Queen"
                    objectPosition="center 20%"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#D1AD62]/25 bg-[#16120D]">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <JewelryImage
                    src={ROYAL_MUSE_MEDIA.diamondMuse}
                    alt="The Royal Muse in black velvet evening gown with diamonds"
                    title="The Diamond Muse"
                    objectPosition="center 20%"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Royal Collection — Four Fashion Campaigns */}
      <section
        id="royal-collection"
        ref={campaignsRef}
        className="border-b border-[#D1AD62]/15 bg-[#0B0907] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#F4EFE6]/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.22em] text-[#D1AD62] uppercase">
                The Royal Collection
              </p>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.08] font-normal text-[#F4EFE6] [font-variant-numeric:lining-nums_tabular-nums]">
                Four Signature Campaigns
              </h2>
            </div>
            <p className="max-w-[44ch] text-[14.5px] leading-[1.68] text-[#C5B9A5]">
              One unmistakable muse photographed across ivory silk, emerald
              velvet, royal burgundy bridal couture, and midnight black haute
              joaillerie.
            </p>
          </div>

          <div className={`reveal-stagger ${campaignsVisible ? 'is-visible' : ''} mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
            {ROYAL_CAMPAIGNS.map((campaign) => (
              <article
                key={campaign.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#F4EFE6]/12 bg-[#13100C] transition-colors duration-200 hover:border-[#D1AD62]/50"
              >
                <button
                  type="button"
                  onClick={() => jumpToShopLook(campaign.id)}
                  aria-label={`Explore ${campaign.title} campaign look`}
                  className="image-glint relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#1A1611] text-left"
                >
                  <JewelryImage
                    src={campaign.image}
                    alt={campaign.imageAlt}
                    title={campaign.title}
                    objectPosition={campaign.objectPosition}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0907]/88 via-[#0B0907]/35 to-transparent"
                  />
                  <span className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-[11.5px] font-medium tracking-[0.16em] text-[#E8CF93] uppercase [font-variant-numeric:lining-nums_tabular-nums]">
                    <span>Chapter {campaign.chapter}</span>
                    <span>{campaign.hotspots.length} Pieces</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11.5px] tracking-[0.04em] text-[#C5B9A5]">
                    {campaign.paletteLabel}
                  </p>
                  <h3 className="font-display mt-1.5 text-[24px] leading-snug text-[#F4EFE6]">
                    {campaign.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[#C5B9A5]">
                    {campaign.attire} · {campaign.jewelleryFocus}
                  </p>
                  <button
                    type="button"
                    onClick={() => jumpToShopLook(campaign.id)}
                    className="mt-5 inline-flex cursor-pointer items-center justify-between border-t border-[#F4EFE6]/10 pt-3.5 text-[12.5px] font-medium tracking-[0.06em] text-[#E8CF93] transition-colors hover:text-[#F4EFE6]"
                  >
                    <span>Shop Her Look</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Shop Her Look */}
      <section
        id="shop-her-look"
        className="border-b border-[#D1AD62]/15 bg-[#0E241C]/35 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.22em] text-[#E8CF93] uppercase">
                Interactive Styling
              </p>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.5vw,3.2rem)] leading-[1.08] font-normal text-[#F4EFE6]">
                Shop Her Look
              </h2>
              <p className="mt-3 max-w-[52ch] text-[14.5px] leading-relaxed text-[#C5B9A5]">
                Tap any numbered marker directly on The Royal Muse—necklace,
                earrings, bangles, ring, maang tikka, or nath—to inspect the
                matching piece and open its full product details.
              </p>
            </div>

            {/* Interactive campaign switcher tabs */}
            <div
              role="tablist"
              aria-label="Shop Her Look campaigns"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[#F4EFE6]/14 bg-[#0B0907]/70 p-1.5"
            >
              {ROYAL_CAMPAIGNS.map((campaign) => {
                const isActive = campaign.id === activeCampaignId;
                return (
                  <button
                    key={campaign.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCampaignId(campaign.id);
                      const fallbackPin =
                        campaign.hotspots[1]?.id ?? campaign.hotspots[0]?.id;
                      if (fallbackPin) setSelectedHotspotId(fallbackPin);
                    }}
                    className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-[12px] font-medium tracking-[0.04em] transition-colors ${
                      isActive
                        ? 'bg-[#D1AD62] text-[#0B0907]'
                        : 'text-[#C5B9A5] hover:bg-[#1A1611] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {campaign.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left interactive hotspot portrait */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#D1AD62]/30 bg-[#0B0907] shadow-2xl">
                <div className="relative aspect-[3/4] w-full">
                  <JewelryImage
                    key={activeCampaign.id}
                    src={activeCampaign.image}
                    alt={activeCampaign.imageAlt}
                    title={activeCampaign.title}
                    objectPosition={activeCampaign.objectPosition}
                    className="hero-portrait-anim h-full w-full object-cover"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0907]/80 via-transparent to-transparent"
                  />

                  {/* Clickable jewellery hotspot pins */}
                  {resolvedHotspots.map(({ hotspot, product }, idx) => {
                    const isSelected = selectedEntry?.hotspot.id === hotspot.id;
                    return (
                      <button
                        key={hotspot.id}
                        type="button"
                        onClick={() => setSelectedHotspotId(hotspot.id)}
                        aria-label={`Inspect ${hotspot.label} — ${product.name}`}
                        aria-pressed={isSelected}
                        style={{
                          left: `${hotspot.x}%`,
                          top: `${hotspot.y}%`,
                        }}
                        className={`group/pin absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums transition-transform duration-200 hover:scale-110 focus-visible:scale-110 sm:h-9 sm:w-9 ${
                          isSelected
                            ? 'scale-110 border-[#0B0907] bg-[#E8CF93] text-[#0B0907] shadow-[0_0_0_5px_rgba(232,207,147,0.32)]'
                            : 'border-[#E8CF93]/85 bg-[#0B0907]/80 text-[#F4EFE6] backdrop-blur-sm hover:bg-[#D1AD62] hover:text-[#0B0907]'
                        }`}
                      >
                        {idx + 1}
                        <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-[#D1AD62]/40 bg-[#0B0907]/95 px-2.5 py-1 text-[11px] font-medium text-[#F4EFE6] shadow-lg group-hover/pin:block group-focus-visible/pin:block">
                          {hotspot.categoryLabel}: {hotspot.label}
                        </span>
                      </button>
                    );
                  })}

                  <p className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[12px] text-[#F4EFE6]">
                    <span className="font-display text-[20px]">
                      {activeCampaign.title}
                    </span>
                    <span className="text-[#E8CF93]">
                      {resolvedHotspots.length} clickable pieces
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Right selected piece spotlight + complete look breakdown */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              {selectedEntry && (
                <div
                  key={selectedEntry.hotspot.id}
                  className="animate-panel overflow-hidden rounded-2xl border border-[#D1AD62]/30 bg-[#13100C] p-5 sm:p-6"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <button
                      type="button"
                      onClick={() => onViewProductDetails(selectedEntry.product)}
                      aria-label={`Open full details for ${selectedEntry.product.name}`}
                      className="h-44 w-full shrink-0 cursor-pointer overflow-hidden rounded-xl border border-[#F4EFE6]/10 bg-[#0B0907] sm:h-40 sm:w-44"
                    >
                      <JewelryImage
                        src={selectedEntry.product.image}
                        alt={selectedEntry.product.name}
                        title={selectedEntry.product.name}
                        objectPosition={
                          selectedEntry.product.imageStyle?.position ?? 'center center'
                        }
                        scale={selectedEntry.product.imageStyle?.scale ?? 1}
                        filter={selectedEntry.product.imageStyle?.filter}
                        className="h-full w-full object-cover"
                      />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-[11.5px] font-medium tracking-[0.14em] text-[#D1AD62] uppercase">
                        Selected · {selectedEntry.hotspot.categoryLabel}
                      </p>
                      <h3 className="font-display mt-1.5 text-[26px] leading-tight text-[#F4EFE6]">
                        {selectedEntry.product.name}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] text-[#C5B9A5] tabular-nums">
                        {selectedEntry.product.purity} ·{' '}
                        {selectedEntry.product.weightGrams.toFixed(1)} g · Demo Data
                      </p>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#C5B9A5]">
                        {selectedEntry.product.shortDescription}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F4EFE6]/10 pt-4">
                        <span className="font-display text-[26px] text-[#E8CF93] [font-variant-numeric:lining-nums_tabular-nums]">
                          {formatINR(selectedEntry.product.price)}
                        </span>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              onViewProductDetails(selectedEntry.product)
                            }
                            className="inline-flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D1AD62]/50 bg-transparent px-4 text-[12px] font-medium text-[#F4EFE6] transition-colors hover:border-[#E8CF93] hover:bg-[#1B1712]"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View Details</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToBag(selectedEntry.product)}
                            className="btn-gold-shimmer inline-flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-4 text-[12px] font-semibold"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add to Bag</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Numbered list of every jewellery item in this campaign */}
              <div className="flex flex-1 flex-col rounded-2xl border border-[#F4EFE6]/12 bg-[#0B0907]/75 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 pb-3.5">
                  <h3 className="font-display text-[22px] text-[#F4EFE6]">
                    Pieces in {activeCampaign.title}
                  </h3>
                  <span className="text-[12px] text-[#C5B9A5]">
                    {activeCampaign.attire}
                  </span>
                </div>

                <ul className="mt-2 divide-y divide-[#F4EFE6]/10">
                  {resolvedHotspots.map(({ hotspot, product }, idx) => {
                    const isSelected = selectedEntry?.hotspot.id === hotspot.id;
                    return (
                      <li key={hotspot.id} className="flex items-center gap-3 py-3">
                        <button
                          type="button"
                          onClick={() => setSelectedHotspotId(hotspot.id)}
                          className={`flex min-w-0 flex-1 cursor-pointer items-center gap-3.5 rounded-lg p-1 text-left transition-colors ${
                            isSelected ? 'text-[#E8CF93]' : 'text-[#F4EFE6] hover:text-[#E8CF93]'
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums ${
                              isSelected
                                ? 'border-[#E8CF93] bg-[#E8CF93] text-[#0B0907]'
                                : 'border-[#D1AD62]/45 text-[#E8CF93]'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13.5px] font-medium">
                              {product.name}
                            </span>
                            <span className="block text-[11.5px] text-[#C5B9A5]">
                              {hotspot.categoryLabel} · {product.purity}
                            </span>
                          </span>
                          <span className="shrink-0 text-[13px] font-medium tabular-nums text-[#E8CF93]">
                            {formatINR(product.price)}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onViewProductDetails(product)}
                          aria-label={`Open product page for ${product.name}`}
                          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#F4EFE6]/12 text-[#C5B9A5] transition-colors hover:border-[#D1AD62]/60 hover:text-[#E8CF93]"
                        >
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bridal Queen Campaign (Royal Burgundy Feature) */}
      <section
        id="bridal-queen-campaign"
        className="relative overflow-hidden border-b border-[#D1AD62]/20 bg-gradient-to-br from-[#320C16] via-[#1C070C] to-[#0B0907] py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1360px] items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D1AD62]/35 bg-[#12060A] shadow-2xl">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <JewelryImage
                  src={bridalCampaign.image}
                  alt={bridalCampaign.imageAlt}
                  title={bridalCampaign.title}
                  objectPosition={bridalCampaign.objectPosition}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-[12px] font-medium tracking-[0.22em] text-[#E8CF93] uppercase">
              Bridal Queen Campaign · Royal Burgundy Edit
            </p>
            <h2
              className="font-display mt-4 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] font-normal text-[#F4EFE6]"
              style={{ textWrap: 'balance' }}
            >
              Seven heirloom ornaments crafted for the ceremonial aisle.
            </h2>
            <div className="hairline-gold my-6 h-px w-28" aria-hidden="true" />
            <p className="max-w-[54ch] text-[15px] leading-[1.75] text-[#E4D8CC]">
              {bridalCampaign.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#F4EFE6]/14 py-6 sm:grid-cols-2">
              {bridalResolved.map(({ hotspot, product }, idx) => (
                <button
                  key={hotspot.id}
                  type="button"
                  onClick={() => onViewProductDetails(product)}
                  className={`group flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#F4EFE6]/10 bg-[#0B0907]/40 px-4 py-3 text-left transition-colors hover:border-[#D1AD62]/55 ${
                    idx === bridalResolved.length - 1 && bridalResolved.length % 2 === 1
                      ? 'sm:col-span-2'
                      : ''
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-[11px] tracking-[0.14em] text-[#D1AD62] uppercase">
                      {hotspot.categoryLabel}
                    </p>
                    <p className="mt-0.5 truncate text-[13.5px] font-medium text-[#F4EFE6]">
                      {product.name}
                    </p>
                  </div>
                  <span className="shrink-0 text-[13px] tabular-nums text-[#E8CF93]">
                    {formatINR(product.price)}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenCollection('bridal-collection')}
                className="btn-gold-shimmer inline-flex h-12 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-7 text-[12.5px] font-semibold tracking-[0.08em]"
              >
                <span>Explore Bridal Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenAppointment}
                className="inline-flex h-12 cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#E8CF93]/45 px-7 text-[13px] font-medium text-[#F4EFE6] transition-colors hover:border-[#E8CF93] hover:bg-[#320C16]/70"
              >
                Book Bridal Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Royal Fashion Gallery */}
      <section
        id="royal-gallery"
        className="border-b border-[#D1AD62]/15 bg-[#0B0907] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#F4EFE6]/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.22em] text-[#D1AD62] uppercase">
                Editorial Lookbook
              </p>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.08] font-normal text-[#F4EFE6]">
                Royal Fashion Gallery
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter royal gallery campaigns"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[#F4EFE6]/12 bg-[#13100C] p-1.5"
            >
              {GALLERY_FILTERS.map((tab) => {
                const active = galleryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setGalleryFilter(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-[12px] font-medium transition-colors ${
                      active
                        ? 'bg-[#D1AD62] text-[#0B0907]'
                        : 'text-[#C5B9A5] hover:bg-[#1E1913] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleGallery.map((item, idx) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-[#F4EFE6]/12 bg-[#13100C] transition-colors hover:border-[#D1AD62]/45"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full preview of ${item.title}`}
                  className="image-glint relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#181410] text-left"
                >
                  <JewelryImage
                    src={item.image}
                    alt={item.imageAlt}
                    title={item.title}
                    objectPosition={item.objectPosition}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0907]/75 via-transparent to-transparent"
                  />
                  <span className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0B0907]/70 text-[#F4EFE6] backdrop-blur-sm transition-colors group-hover:border-[#D1AD62] group-hover:text-[#E8CF93]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="p-5">
                  <p className="text-[11px] font-medium tracking-[0.16em] text-[#D1AD62] uppercase">
                    {item.campaignLabel}
                  </p>
                  <h3 className="font-display mt-1.5 text-[23px] text-[#F4EFE6]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#C5B9A5]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Behind The Crown (Warm Ivory Cream Editorial Contrast) */}
      <section
        id="behind-the-crown"
        className="border-b border-[#D1AD62]/30 bg-[#F4EFE6] py-20 text-[#181410] lg:py-24"
      >
        <div className="mx-auto grid max-w-[1360px] items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#181410]/12 bg-[#E8DFD2] shadow-xl shadow-black/8">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <JewelryImage
                  src={ROYAL_MUSE_MEDIA.behindCrown}
                  alt="The Royal Muse studying hand-drawn jewellery sketches and 22K gold necklaces on burgundy velvet trays in the atelier"
                  title="Behind The Crown"
                  objectPosition="center 32%"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[12px] font-medium tracking-[0.22em] text-[#8B6B29] uppercase">
              Behind The Crown
            </p>
            <h2
              className="font-display mt-3 text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.08] font-normal text-[#181410]"
              style={{ textWrap: 'balance' }}
            >
              Crafted identity, transparent storytelling.
            </h2>
            <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.72] text-[#4C4338]">
              Every frame of The Royal Muse campaign was art-directed around
              real Indian textile palettes, heritage jewellery proportions, and
              honest digital provenance.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#181410]/14 pt-7 sm:grid-cols-2">
              {BEHIND_THE_CROWN_CHAPTERS.map((chapter) => (
                <div key={chapter.number}>
                  <p className="font-display text-[17px] font-medium text-[#8B6B29] [font-variant-numeric:lining-nums_tabular-nums]">
                    {chapter.number}. {chapter.title}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4C4338]">
                    {chapter.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RoyalGalleryLightbox
        items={visibleGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onShopCampaign={jumpToShopLook}
      />
    </div>
  );
}
