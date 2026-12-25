import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Info,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import {
  JEWELLERY_CATEGORIES,
  type JewelleryCategoryId,
} from '../data/showroomData';
import type { Product } from '../data/catalog';
import { calculatePriceBreakup, formatINR } from '../utils/commerce';
import { JewelryImage } from './JewelryImage';
import { ShowroomProductCard } from './ShowroomProductCard';

interface ProductDetailViewProps {
  product: Product;
  catalog: Product[];
  wishlistIds: string[];
  isSaved: boolean;
  onBack: () => void;
  onOpenCategory: (categoryId: JewelleryCategoryId, subcategory?: string) => void;
  onToggleSave: (productId: string) => void;
  onAddToBag: (product: Product, variant: string) => void;
  onViewDetails: (product: Product) => void;
  onBookViewing: () => void;
}

export function ProductDetailView({
  product,
  catalog,
  wishlistIds,
  isSaved,
  onBack,
  onOpenCategory,
  onToggleSave,
  onAddToBag,
  onViewDetails,
  onBookViewing,
}: ProductDetailViewProps) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0] ?? 'Standard'
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedVariant(product.variants[0] ?? 'Standard');
    setCopied(false);
  }, [product]);

  const breakup = calculatePriceBreakup(product);
  const categoryMeta = JEWELLERY_CATEGORIES.find(
    (c) => c.id === product.jewelleryCategory
  );

  const related = catalog
    .filter(
      (p) =>
        p.id !== product.id && p.jewelleryCategory === product.jewelleryCategory
    )
    .slice(0, 4);

  const handleShare = () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#product/${product.slug}`;
      void navigator.clipboard?.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="min-h-screen bg-[#FAF7F2] pb-24 text-[#1C1610]">
      {/* Breadcrumb bar */}
      <div className="border-b border-[#E5DAC6] bg-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#7A6C59]"
          >
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#1C1610] transition-colors hover:text-[#9A742B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Showroom</span>
            </button>
            {categoryMeta && (
              <>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => onOpenCategory(categoryMeta.id)}
                  className="cursor-pointer transition-colors hover:text-[#9A742B]"
                >
                  {categoryMeta.label}
                </button>
              </>
            )}
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() =>
                onOpenCategory(product.jewelleryCategory, product.subcategory)
              }
              className="cursor-pointer transition-colors hover:text-[#9A742B]"
            >
              {product.subcategory}
            </button>
            <span aria-hidden="true">/</span>
            <span className="line-clamp-1 font-medium text-[#9A742B]">
              {product.name}
            </span>
          </nav>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DFD5C5] bg-[#FAF7F2] px-3 py-1.5 text-[12px] font-medium text-[#1C1610] transition-colors hover:border-[#B08938]"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copied ? 'Link Copied' : 'Share Piece'}</span>
          </button>
        </div>
      </div>

      {/* Main Product Showcase */}
      <div className="mx-auto max-w-[1360px] px-5 pt-10 sm:px-8 lg:px-12">
        <div className="grid gap-10 rounded-3xl border border-[#DFD5C5] bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          {/* Left: Large Studio Image */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E6DCCA] bg-[#F4EFE6]">
              <JewelryImage
                src={product.image}
                alt={`${product.name} full studio view`}
                title={product.name}
                objectPosition={product.imageStyle?.position}
                scale={product.imageStyle?.scale}
                filter={product.imageStyle?.filter}
                eager
              />
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#E2D4B7] bg-[#FAF5EB] px-4 py-3 text-[12.5px] text-[#5C4B2C]">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold">Demo Data Notice:</strong> All purity specs, weights, ₹ pricing, and reference IDs ({product.huid}) are clearly marked placeholders for demonstration purposes.
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#EAE0D0] bg-[#FAF7F2] p-3.5">
                <p className="text-[11px] font-medium tracking-[0.08em] text-[#7A6C59] uppercase">
                  Material
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#1C1610]">
                  {product.material}
                </p>
              </div>
              <div className="rounded-xl border border-[#EAE0D0] bg-[#FAF7F2] p-3.5">
                <p className="text-[11px] font-medium tracking-[0.08em] text-[#7A6C59] uppercase">
                  Purity
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#1C1610]">
                  {product.purity}
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-[#EAE0D0] bg-[#FAF7F2] p-3.5 sm:col-span-1">
                <p className="text-[11px] font-medium tracking-[0.08em] text-[#7A6C59] uppercase">
                  Approx. Weight
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#1C1610] [font-variant-numeric:lining-nums_tabular-nums]">
                  {product.weightGrams.toFixed(1)} g
                </p>
              </div>
            </div>
          </div>

          {/* Right: Complete Info & Purchase Controls */}
          <div className="flex flex-col lg:col-span-6">
            <p className="text-[12px] font-semibold tracking-[0.16em] text-[#9A742B] uppercase">
              {categoryMeta?.label ?? product.jewelleryCategory} ·{' '}
              {product.subcategory}
            </p>
            <h1 className="font-display mt-2 text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] font-normal text-[#1C1610]">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-[28px] font-semibold text-[#1C1610] [font-variant-numeric:lining-nums_tabular-nums]">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-[16px] text-[#8E806D] line-through [font-variant-numeric:lining-nums_tabular-nums]">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
              <span className="text-[12.5px] text-[#7A6C59]">
                Incl. 3% GST (Sample Price)
              </span>
            </div>

            <p className="mt-4 text-[14.5px] leading-[1.7] text-[#4E4337]">
              {product.story}
            </p>

            {/* Variant / Size selector */}
            <div className="mt-6">
              <p className="text-[12px] font-semibold tracking-[0.1em] text-[#1C1610] uppercase">
                Select Finish / Size
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = variant === selectedVariant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`cursor-pointer rounded-lg border px-4 py-2 text-[12.5px] font-medium transition-colors ${
                        active
                          ? 'border-[#1C1610] bg-[#1C1610] text-[#FAF7F2]'
                          : 'border-[#D4C7B2] bg-[#FAF7F2] text-[#1C1610] hover:border-[#B08938]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Itemized Price Breakup */}
            <div className="mt-6 rounded-2xl border border-[#E6DCCA] bg-[#FAF7F2] p-5">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#9A742B] uppercase">
                Sample Price Breakup (Demo)
              </p>
              <dl className="mt-3 space-y-2 text-[13.5px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5C5042]">
                    Precious Metal ({product.purity}, {product.weightGrams.toFixed(1)} g)
                  </dt>
                  <dd className="font-medium text-[#1C1610] [font-variant-numeric:lining-nums_tabular-nums]">
                    {formatINR(breakup.metalValue)}
                  </dd>
                </div>
                {breakup.stoneValue > 0 && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5C5042]">Diamonds / Gemstones</dt>
                    <dd className="font-medium text-[#1C1610] [font-variant-numeric:lining-nums_tabular-nums]">
                      {formatINR(breakup.stoneValue)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5C5042]">Estimated Making Charges</dt>
                  <dd className="font-medium text-[#1C1610] [font-variant-numeric:lining-nums_tabular-nums]">
                    {formatINR(breakup.makingCharges)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5C5042]">Statutory GST (3%)</dt>
                  <dd className="font-medium text-[#1C1610] [font-variant-numeric:lining-nums_tabular-nums]">
                    {formatINR(breakup.gstAmount)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-[#DDD1BC] pt-2.5 text-[15px] font-semibold">
                  <dt className="text-[#1C1610]">Total Demo Price</dt>
                  <dd className="text-[#9A742B] [font-variant-numeric:lining-nums_tabular-nums]">
                    {formatINR(breakup.total)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Specifications list */}
            <div className="mt-6 space-y-2 border-t border-[#EAE0D0] pt-5">
              <div className="flex items-start gap-2.5 text-[13px] text-[#5C5042]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]"
                  aria-hidden="true"
                />
                <span>{product.certification}</span>
              </div>
              <ul className="space-y-1.5 text-[13px] text-[#5C5042]">
                {product.specifications.map((spec) => (
                  <li key={spec} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A742B]"
                      aria-hidden="true"
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={() => onAddToBag(product, selectedVariant)}
                className="h-12 flex-1 cursor-pointer rounded-xl bg-[#1C1610] px-6 text-[13.5px] font-semibold tracking-[0.04em] text-[#FAF7F2] transition-colors hover:bg-[#9A742B]"
              >
                Add to Shopping Bag
              </button>
              <button
                type="button"
                onClick={() => onToggleSave(product.id)}
                aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={isSaved}
                className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#D4C7B2] bg-[#FAF7F2] text-[#1C1610] transition-colors hover:border-[#B08938] hover:text-[#9A742B]"
              >
                <Heart
                  className={`h-5 w-5 ${
                    isSaved ? 'fill-[#B08938] text-[#B08938]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={onBookViewing}
              className="mt-3.5 cursor-pointer text-center text-[13px] font-medium text-[#7A6C59] underline decoration-[#C5A059]/60 underline-offset-4 transition-colors hover:text-[#1C1610]"
            >
              Request a private salon or video viewing
            </button>
          </div>
        </div>

        {/* Related Pieces */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="mb-7 flex items-end justify-between border-b border-[#E2D8C7] pb-4">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.18em] text-[#9A742B] uppercase">
                  Continue Exploring
                </p>
                <h2 className="font-display mt-1 text-[30px] leading-tight font-normal text-[#1C1610]">
                  More in {categoryMeta?.label ?? 'This Category'}
                </h2>
              </div>
              {categoryMeta && (
                <button
                  type="button"
                  onClick={() => onOpenCategory(categoryMeta.id)}
                  className="cursor-pointer text-[13px] font-medium text-[#9A742B] underline decoration-[#C5A059]/60 underline-offset-4 hover:text-[#1C1610]"
                >
                  View all
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ShowroomProductCard
                  key={item.id}
                  product={item}
                  isSaved={wishlistIds.includes(item.id)}
                  onToggleSave={onToggleSave}
                  onViewDetails={onViewDetails}
                  onAddToBag={(p) => onAddToBag(p, p.variants[0] ?? 'Standard')}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
