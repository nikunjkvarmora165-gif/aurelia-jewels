import { useEffect, useState } from 'react';
import { Check, Heart, ShieldCheck, X } from 'lucide-react';
import type { Product } from '../data/catalog';
import { calculatePriceBreakup, formatINR } from '../utils/commerce';
import { JewelryImage } from './JewelryImage';

interface ProductDetailModalProps {
  product: Product | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (productId: string) => void;
  onAddToBag: (product: Product, variant: string) => void;
  onBookViewing: () => void;
}

export function ProductDetailModal({
  product,
  isSaved,
  onClose,
  onToggleSave,
  onAddToBag,
  onBookViewing,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? 'Standard');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const breakup = calculatePriceBreakup(product);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="animate-modal relative z-10 max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#D1AD62]/30 bg-[#100D0A] text-[#F4EFE6] shadow-2xl shadow-black/60">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#F4EFE6]/15 bg-[#0B0907]/80 text-[#F4EFE6] backdrop-blur-sm transition-colors hover:border-[#D1AD62] hover:text-[#E8CF93]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid items-stretch lg:grid-cols-12">
          {/* Left visual showcase */}
          <div className="flex flex-col justify-center gap-6 bg-[#0B0907] p-5 sm:p-7 lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#F4EFE6]/10 bg-[#13100C]">
              <JewelryImage
                src={product.image}
                alt={`${product.name} detailed studio photograph`}
                title={product.name}
                objectPosition={product.imageStyle?.position}
                scale={product.imageStyle?.scale}
                filter={product.imageStyle?.filter}
              />
            </div>

            <div className="space-y-3 border-t border-[#F4EFE6]/10 pt-5">
              <div className="flex items-start gap-2.5 text-[13px] text-[#C5B9A5]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D1AD62]"
                  aria-hidden="true"
                />
                <span>
                  {product.certification}
                  {product.huid ? ` · ${product.huid}` : ''}
                </span>
              </div>
              <ul className="space-y-1.5 text-[13px] text-[#C5B9A5]">
                {product.specifications.map((spec) => (
                  <li key={spec} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D1AD62]/80"
                      aria-hidden="true"
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right contiguous purchase module */}
          <div className="flex flex-col p-6 sm:p-8 lg:col-span-6">
            <p className="text-[12px] tracking-[0.12em] text-[#D1AD62] uppercase">
              {product.subcategory} · {product.purity}
            </p>
            <h2 className="font-display mt-2 pr-8 text-[32px] leading-[1.1] font-normal text-[#F4EFE6] sm:text-[36px]">
              {product.name}
            </h2>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-[24px] font-medium text-[#F4EFE6] tabular-nums">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-[15px] text-[#C5B9A5]/70 line-through tabular-nums">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
              <span className="text-[12px] text-[#C5B9A5]">
                Incl. 3% GST
              </span>
            </div>

            <p className="mt-4 text-[14px] leading-[1.7] text-[#C5B9A5]">
              {product.story}
            </p>

            {/* Variant / Size selector */}
            <div className="mt-6">
              <p className="text-[12px] font-medium tracking-[0.1em] text-[#E8CF93] uppercase">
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
                      className={`cursor-pointer rounded-lg border px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                        active
                          ? 'border-[#D1AD62] bg-[#D1AD62]/15 text-[#F4EFE6]'
                          : 'border-[#F4EFE6]/15 text-[#C5B9A5] hover:border-[#D1AD62]/50 hover:text-[#F4EFE6]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Transparent Price Breakup Table */}
            <div className="mt-6 rounded-xl border border-[#F4EFE6]/12 bg-[#16120E] p-4">
              <p className="text-[12px] font-medium tracking-[0.1em] text-[#D1AD62] uppercase">
                Transparent Price Breakup (Demo Data)
              </p>
              <dl className="mt-3 space-y-2 text-[13px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#C5B9A5]">
                    Precious Metal ({product.purity}, {product.weightGrams.toFixed(1)} g gross)
                  </dt>
                  <dd className="tabular-nums text-[#F4EFE6]">
                    {formatINR(breakup.metalValue)}
                  </dd>
                </div>
                {breakup.stoneValue > 0 && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C5B9A5]">Natural Diamonds / Gemstones</dt>
                    <dd className="tabular-nums text-[#F4EFE6]">
                      {formatINR(breakup.stoneValue)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-[#C5B9A5]">Artisan Making Charges</dt>
                  <dd className="tabular-nums text-[#F4EFE6]">
                    {formatINR(breakup.makingCharges)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#C5B9A5]">Statutory GST (3%)</dt>
                  <dd className="tabular-nums text-[#F4EFE6]">
                    {formatINR(breakup.gstAmount)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-[#F4EFE6]/12 pt-2.5 text-[14px] font-medium">
                  <dt className="text-[#F4EFE6]">Total Insured Price</dt>
                  <dd className="tabular-nums text-[#E8CF93]">
                    {formatINR(breakup.total)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Primary Actions */}
            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, selectedVariant || product.variants[0]);
                  onClose();
                }}
                className="btn-gold-shimmer h-12 flex-1 cursor-pointer rounded-lg px-6 text-[13px] font-semibold tracking-[0.06em]"
              >
                Add to Shopping Bag
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(product.id)}
                aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={isSaved}
                className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#F4EFE6]/20 text-[#F4EFE6] transition-colors hover:border-[#D1AD62] hover:text-[#E8CF93]"
              >
                <Heart
                  className={`h-5 w-5 ${
                    isSaved ? 'fill-[#D1AD62] text-[#D1AD62]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookViewing();
              }}
              className="mt-3.5 cursor-pointer text-center text-[12.5px] text-[#C5B9A5] underline decoration-[#D1AD62]/40 underline-offset-4 transition-colors hover:text-[#E8CF93]"
            >
              Request a private video viewing of this piece
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
