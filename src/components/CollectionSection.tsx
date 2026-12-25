import { Search, X } from 'lucide-react';
import { CATEGORIES, type CategoryId, type Product } from '../data/catalog';
import type { SortOption } from '../utils/commerce';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ProductCard } from './ProductCard';

interface CollectionSectionProps {
  products: Product[];
  totalCatalogCount: number;
  activeCategory: CategoryId;
  searchQuery: string;
  sortBy: SortOption;
  wishlistIds: string[];
  onSelectCategory: (category: CategoryId) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
  onResetFilters: () => void;
  onToggleSave: (productId: string) => void;
  onInspectProduct: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onOpenShowroom: () => void;
}

export function CollectionSection({
  products,
  totalCatalogCount,
  activeCategory,
  searchQuery,
  sortBy,
  wishlistIds,
  onSelectCategory,
  onSearchChange,
  onSortChange,
  onResetFilters,
  onToggleSave,
  onInspectProduct,
  onAddToBag,
  onOpenShowroom,
}: CollectionSectionProps) {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.05);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory);
  const previewLimit = 12;
  const displayedProducts = products.slice(0, previewLimit);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="bg-[#0B0907] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#F4EFE6]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#D1AD62] uppercase">
              Signature Highlights · Demo Data
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#F4EFE6]">
              Fine Jewellery Collections
            </h2>
          </div>

          <p className="text-[13px] text-[#C5B9A5] tabular-nums">
            {activeCategoryMeta?.meta}
            <span aria-hidden="true" className="mx-2 text-[#D1AD62]/50">
              ·
            </span>
            Showing {displayedProducts.length} of {products.length}{' '}
            {products.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        {/* Interactive Filter Tabs, Search & Sort Toolbar */}
        <div className="mt-7 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div
            role="tablist"
            aria-label="Filter jewellery by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#F4EFE6]/10 bg-[#13100C] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const savedSuffix =
                category.id === 'saved' && wishlistIds.length > 0
                  ? ` (${wishlistIds.length})`
                  : '';

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category.id)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#D1AD62] text-[#0B0907]'
                      : 'text-[#C5B9A5] hover:bg-[#1E1913] hover:text-[#F4EFE6]'
                  }`}
                >
                  {category.label}
                  {savedSuffix}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-68">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C5B9A5]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Search jewellery catalogue"
                placeholder="Search bridal, groom..."
                className="h-11 w-full rounded-xl border border-[#F4EFE6]/15 bg-[#13100C] pr-9 pl-10 text-[13px] text-[#F4EFE6] placeholder:text-[#C5B9A5]/60 focus:border-[#D1AD62]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[#C5B9A5] hover:text-[#F4EFE6]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort jewellery"
              className="h-11 cursor-pointer rounded-xl border border-[#F4EFE6]/15 bg-[#13100C] px-3.5 text-[13px] text-[#F4EFE6] focus:border-[#D1AD62]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="popularity">Sort: Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="weight-desc">Gold Weight: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {displayedProducts.length > 0 ? (
          <>
            <div
              data-testid="product-grid"
              className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
            >
              {displayedProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSaved={wishlistIds.includes(product.id)}
                  onToggleSave={onToggleSave}
                  onInspect={onInspectProduct}
                  onAddToBag={onAddToBag}
                  delayMs={Math.min(index * 40, 200)}
                  visible={isVisible}
                />
              ))}
            </div>

            <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center">
              <button
                type="button"
                onClick={onOpenShowroom}
                className="btn-gold-shimmer h-12 cursor-pointer rounded-xl px-8 text-[13px] font-semibold tracking-[0.06em]"
              >
                Explore All {totalCatalogCount} Pieces in Full Showroom
              </button>
              <p className="text-[12px] text-[#C5B9A5]/75">
                Filter across all 10 categories, 52 subcategories, materials &amp; ₹ price ranges
              </p>
            </div>
          </>
        ) : (
          <div className="mt-12 rounded-2xl border border-[#F4EFE6]/12 bg-[#13100C] px-6 py-16 text-center">
            <h3 className="font-display text-2xl text-[#F4EFE6]">
              {activeCategory === 'saved'
                ? 'Your saved collection is empty'
                : 'No pieces match your current filter'}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-[#C5B9A5]">
              {activeCategory === 'saved'
                ? 'Tap the heart icon on any piece to keep your favourites close for your next viewing.'
                : 'Try adjusting your search keywords or browse the complete Aurelia Jewels collection.'}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 cursor-pointer rounded-lg border border-[#D1AD62]/50 px-6 py-2.5 text-[12.5px] font-medium text-[#E8CF93] transition-colors hover:bg-[#D1AD62] hover:text-[#0B0907]"
            >
              Show All Pieces
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
