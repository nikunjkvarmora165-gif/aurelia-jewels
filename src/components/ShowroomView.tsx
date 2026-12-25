import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Info,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  JEWELLERY_CATEGORIES,
  MAIN_COLLECTIONS,
  MATERIAL_FILTERS,
  PRICE_RANGES,
  type JewelleryCategoryId,
  type MainCollectionId,
  type MaterialType,
} from '../data/showroomData';
import type { Product } from '../data/catalog';
import {
  filterAndSortShowroomProducts,
  type SortOption,
} from '../utils/commerce';
import { JewelryImage } from './JewelryImage';
import { ShowroomProductCard } from './ShowroomProductCard';

interface ShowroomViewProps {
  catalog: Product[];
  wishlistIds: string[];
  initialCategory: 'all' | JewelleryCategoryId | 'saved';
  initialSubcategory: string;
  initialCollection: 'all' | MainCollectionId;
  onBackHome: () => void;
  onToggleSave: (productId: string) => void;
  onViewDetails: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

const PAGE_SIZE = 24;

export function ShowroomView({
  catalog,
  wishlistIds,
  initialCategory,
  initialSubcategory,
  initialCollection,
  onBackHome,
  onToggleSave,
  onViewDetails,
  onAddToBag,
}: ShowroomViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | JewelleryCategoryId | 'saved'
  >(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] =
    useState<string>(initialSubcategory);
  const [selectedCollection, setSelectedCollection] = useState<
    'all' | MainCollectionId
  >(initialCollection);
  const [selectedMaterial, setSelectedMaterial] = useState<'all' | MaterialType>(
    'all'
  );
  const [selectedPriceId, setSelectedPriceId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('popularity');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync incoming navigation target when user picks a different category/collection link
  useEffect(() => {
    setSelectedCategory(initialCategory);
    setSelectedSubcategory(initialSubcategory);
    setSelectedCollection(initialCollection);
    setVisibleCount(PAGE_SIZE);
  }, [initialCategory, initialSubcategory, initialCollection]);

  // Reset pagination whenever filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    selectedCategory,
    selectedSubcategory,
    selectedCollection,
    selectedMaterial,
    selectedPriceId,
    searchQuery,
    sortBy,
  ]);

  const activePriceRange =
    PRICE_RANGES.find((r) => r.id === selectedPriceId) ?? PRICE_RANGES[0];

  const activeCategoryMeta =
    selectedCategory !== 'all' && selectedCategory !== 'saved'
      ? JEWELLERY_CATEGORIES.find((c) => c.id === selectedCategory) ?? null
      : null;

  const activeCollectionMeta =
    selectedCollection !== 'all'
      ? MAIN_COLLECTIONS.find((c) => c.id === selectedCollection) ?? null
      : null;

  const filteredProducts = useMemo(
    () =>
      filterAndSortShowroomProducts(catalog, {
        jewelleryCategory: selectedCategory,
        subcategory: selectedSubcategory || 'all',
        collection: selectedCollection,
        material: selectedMaterial,
        minPrice: activePriceRange.min,
        maxPrice: activePriceRange.max,
        query: searchQuery,
        sort: sortBy,
        wishlistIds,
      }),
    [
      catalog,
      selectedCategory,
      selectedSubcategory,
      selectedCollection,
      selectedMaterial,
      activePriceRange,
      searchQuery,
      sortBy,
      wishlistIds,
    ]
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = filteredProducts.length > visibleCount;

  const bannerTitle =
    selectedCategory === 'saved'
      ? 'Your Saved Wishlist'
      : activeCategoryMeta
      ? selectedSubcategory && selectedSubcategory !== 'all'
        ? `${activeCategoryMeta.label} — ${selectedSubcategory}`
        : activeCategoryMeta.label
      : activeCollectionMeta
      ? activeCollectionMeta.label
      : 'Complete Jewellery Showroom';

  const bannerSubtitle =
    selectedCategory === 'saved'
      ? 'Pieces you saved across categories and collections, stored locally in your browser.'
      : activeCategoryMeta
      ? activeCategoryMeta.tagline
      : activeCollectionMeta
      ? activeCollectionMeta.description
      : 'Browse every major type of Indian jewellery across Gold, Silver, Diamond, and Platinum edits.';

  const bannerImage =
    activeCategoryMeta?.heroImage ??
    activeCollectionMeta?.heroImage ??
    '/src/assets/images/wedding_couple_suite_1798169101762.jpg';

  const bannerPosition =
    activeCategoryMeta?.heroPosition ??
    activeCollectionMeta?.heroPosition ??
    'center center';

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    (selectedSubcategory !== '' && selectedSubcategory !== 'all') ||
    selectedCollection !== 'all' ||
    selectedMaterial !== 'all' ||
    selectedPriceId !== 'all' ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedSubcategory('all');
    setSelectedCollection('all');
    setSelectedMaterial('all');
    setSelectedPriceId('all');
    setSearchQuery('');
    setSortBy('popularity');
  };

  return (
    <section
      id="showroom-page"
      className="min-h-screen bg-[#FAF7F2] pb-24 text-[#1C1610]"
    >
      {/* Breadcrumb & Top Hero Banner */}
      <div className="border-b border-[#E5DAC6] bg-white">
        <div className="mx-auto max-w-[1360px] px-5 pt-6 pb-10 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#7A6C59]"
            >
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#1C1610] transition-colors hover:text-[#9A742B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Home</span>
              </button>
              <span aria-hidden="true">/</span>
              <span>Showroom</span>
              {(activeCategoryMeta || activeCollectionMeta || selectedCategory === 'saved') && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="font-medium text-[#9A742B]">
                    {bannerTitle}
                  </span>
                </>
              )}
            </nav>

            <p className="text-[12.5px] font-medium text-[#5C5042] [font-variant-numeric:lining-nums_tabular-nums]">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-semibold tracking-[0.2em] text-[#9A742B] uppercase">
                {activeCollectionMeta
                  ? activeCollectionMeta.eyebrow
                  : activeCategoryMeta
                  ? 'Category Showroom'
                  : selectedCategory === 'saved'
                  ? 'Saved Locally'
                  : 'Aurelia Jewels Collection'}
              </p>
              <h1 className="font-display mt-2 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] font-normal text-[#1C1610]">
                {bannerTitle}
              </h1>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#5C5042]">
                {bannerSubtitle}
              </p>

              {/* Demo Data Notice */}
              <div className="mt-5 inline-flex items-start gap-2.5 rounded-xl border border-[#DFD1B5] bg-[#FAF5EB] px-4 py-2.5 text-[12.5px] text-[#5C4B2C]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold">Demo Data:</strong> Product weights, ₹ prices, purity labels, and reference codes are illustrative placeholders for showroom demonstration.
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DFD5C5] bg-[#F4EFE6] shadow-sm">
                <JewelryImage
                  src={bannerImage}
                  alt={bannerTitle}
                  title={bannerTitle}
                  objectPosition={bannerPosition}
                  eager
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area: Sidebar Filters + Product Grid */}
      <div className="mx-auto max-w-[1360px] px-5 pt-8 sm:px-8 lg:px-12">
        {/* Category Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Jewellery categories"
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#E2D8C7] bg-white p-2 shadow-[0_8px_24px_-18px_rgba(28,22,16,0.16)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => {
              setSelectedCategory('all');
              setSelectedSubcategory('all');
              setSelectedCollection('all');
            }}
            className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
              selectedCategory === 'all' && selectedCollection === 'all'
                ? 'bg-[#1C1610] text-[#FAF7F2]'
                : 'text-[#5C5042] hover:bg-[#F4EFE6] hover:text-[#1C1610]'
            }`}
          >
            All ({catalog.length})
          </button>

          {JEWELLERY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const count = catalog.filter(
              (p) => p.jewelleryCategory === cat.id
            ).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSelectedSubcategory('all');
                  setSelectedCollection('all');
                }}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                  active
                    ? 'bg-[#1C1610] text-[#FAF7F2]'
                    : 'text-[#5C5042] hover:bg-[#F4EFE6] hover:text-[#1C1610]'
                }`}
              >
                {cat.shortLabel} ({count})
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'saved'}
            onClick={() => {
              setSelectedCategory('saved');
              setSelectedSubcategory('all');
              setSelectedCollection('all');
            }}
            className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
              selectedCategory === 'saved'
                ? 'bg-[#9A742B] text-white'
                : 'text-[#5C5042] hover:bg-[#F4EFE6] hover:text-[#1C1610]'
            }`}
          >
            Wishlist ({wishlistIds.length})
          </button>
        </div>

        {/* Subcategory Pills when a specific jewellery category is active */}
        {activeCategoryMeta && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11.5px] font-semibold tracking-[0.1em] text-[#7A6C59] uppercase">
              Subcategory:
            </span>
            <button
              type="button"
              onClick={() => setSelectedSubcategory('all')}
              className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                !selectedSubcategory || selectedSubcategory === 'all'
                  ? 'border-[#B08938] bg-[#FAF0DC] text-[#1C1610]'
                  : 'border-[#DFD5C5] bg-white text-[#5C5042] hover:border-[#B08938]'
              }`}
            >
              All {activeCategoryMeta.shortLabel}
            </button>
            {activeCategoryMeta.subcategories.map((sub) => {
              const active = selectedSubcategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubcategory(sub)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                    active
                      ? 'border-[#B08938] bg-[#FAF0DC] text-[#1C1610]'
                      : 'border-[#DFD5C5] bg-white text-[#5C5042] hover:border-[#B08938]'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        )}

        {/* Search, Material, Price Range, Collection & Sort Toolbar */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#E2D8C7] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A6C59]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jhumka, payal, diamond..."
              aria-label="Search showroom products"
              className="h-11 w-full rounded-xl border border-[#DFD5C5] bg-[#FAF7F2] pr-9 pl-10 text-[13px] text-[#1C1610] placeholder:text-[#8E806D] focus:border-[#B08938] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[#7A6C59] hover:text-[#1C1610]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#DFD5C5] bg-[#FAF7F2] px-3.5 text-[13px] font-medium text-[#1C1610] sm:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Filters</span>
            </button>

            <div
              className={`${
                mobileFiltersOpen ? 'flex' : 'hidden'
              } w-full flex-col gap-2.5 sm:flex sm:w-auto sm:flex-row sm:flex-wrap sm:items-center`}
            >
              {/* Collection select */}
              <select
                value={selectedCollection}
                onChange={(e) => {
                  setSelectedCollection(e.target.value as 'all' | MainCollectionId);
                  if (e.target.value !== 'all') {
                    setSelectedCategory('all');
                    setSelectedSubcategory('all');
                  }
                }}
                aria-label="Filter by collection"
                className="h-11 cursor-pointer rounded-xl border border-[#DFD5C5] bg-[#FAF7F2] px-3 text-[13px] text-[#1C1610] focus:border-[#B08938] focus:outline-none"
              >
                <option value="all">Collection: All</option>
                {MAIN_COLLECTIONS.map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.label}
                  </option>
                ))}
              </select>

              {/* Material select */}
              <select
                value={selectedMaterial}
                onChange={(e) =>
                  setSelectedMaterial(e.target.value as 'all' | MaterialType)
                }
                aria-label="Filter by material"
                className="h-11 cursor-pointer rounded-xl border border-[#DFD5C5] bg-[#FAF7F2] px-3 text-[13px] text-[#1C1610] focus:border-[#B08938] focus:outline-none"
              >
                {MATERIAL_FILTERS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.id === 'all' ? 'Material: All' : `Material: ${m.label}`}
                  </option>
                ))}
              </select>

              {/* Price range select */}
              <select
                value={selectedPriceId}
                onChange={(e) => setSelectedPriceId(e.target.value)}
                aria-label="Filter by price range in INR"
                className="h-11 cursor-pointer rounded-xl border border-[#DFD5C5] bg-[#FAF7F2] px-3 text-[13px] text-[#1C1610] focus:border-[#B08938] focus:outline-none"
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.id === 'all' ? 'Price: Any (₹)' : range.label}
                  </option>
                ))}
              </select>

              {/* Sort select */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-11 cursor-pointer rounded-xl border border-[#DFD5C5] bg-[#FAF7F2] px-3 text-[13px] text-[#1C1610] focus:border-[#B08938] focus:outline-none"
              >
                <option value="popularity">Sort: Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="weight-desc">Weight: High to Low</option>
                <option value="newest">Sort: New Arrivals</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#C5A059] px-3.5 text-[12.5px] font-medium text-[#8E6B24] transition-colors hover:bg-[#1C1610] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {visibleProducts.length > 0 ? (
          <>
            <div
              data-testid="showroom-grid"
              className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {visibleProducts.map((product) => (
                <ShowroomProductCard
                  key={product.id}
                  product={product}
                  isSaved={wishlistIds.includes(product.id)}
                  onToggleSave={onToggleSave}
                  onViewDetails={onViewDetails}
                  onAddToBag={onAddToBag}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 text-center">
                <p className="mb-3 text-[13px] text-[#5C5042] [font-variant-numeric:lining-nums_tabular-nums]">
                  Showing {visibleProducts.length} of {filteredProducts.length}{' '}
                  pieces
                </p>
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                  className="inline-flex h-12 cursor-pointer items-center justify-center rounded-xl border border-[#1C1610] bg-white px-8 text-[13px] font-semibold tracking-[0.04em] text-[#1C1610] transition-colors hover:bg-[#1C1610] hover:text-[#FAF7F2]"
                >
                  Load More Products ({filteredProducts.length - visibleProducts.length}{' '}
                  remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-12 rounded-2xl border border-[#DFD5C5] bg-white px-6 py-16 text-center">
            <h2 className="font-display text-3xl text-[#1C1610]">
              No matching jewellery found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-[#5C5042]">
              {selectedCategory === 'saved'
                ? 'Your wishlist is currently empty. Save pieces across any category using the heart button.'
                : 'Try adjusting your search keywords, material filter, or ₹ price range to view more designs.'}
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 h-11 cursor-pointer rounded-xl bg-[#1C1610] px-6 text-[13px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#9A742B]"
            >
              View All {catalog.length} Pieces
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
