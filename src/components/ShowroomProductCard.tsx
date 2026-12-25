import { Heart } from 'lucide-react';
import type { Product } from '../data/catalog';
import { formatINR } from '../utils/commerce';
import { JewelryImage } from './JewelryImage';

interface ShowroomProductCardProps {
  product: Product;
  isSaved: boolean;
  onToggleSave: (productId: string) => void;
  onViewDetails: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

export function ShowroomProductCard({
  product,
  isSaved,
  onToggleSave,
  onViewDetails,
  onAddToBag,
}: ShowroomProductCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#DFD5C5] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059] hover:shadow-[0_18px_40px_-20px_rgba(28,22,16,0.22)] sm:p-3.5">
      {/* Studio Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4EFE6]">
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          aria-label={`View details for ${product.name}`}
          className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B08938]"
        >
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]">
            <JewelryImage
              src={product.image}
              alt={`${product.name} — ${product.shortDescription}`}
              title={product.name}
              objectPosition={product.imageStyle?.position}
              scale={product.imageStyle?.scale}
              filter={product.imageStyle?.filter}
            />
          </div>
        </button>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(product.id);
          }}
          aria-label={
            isSaved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={isSaved}
          className="absolute top-3 right-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1C1610]/12 bg-white/92 text-[#1C1610] shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-[#B08938] hover:text-[#9A742B]"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isSaved ? 'fill-[#B08938] text-[#B08938]' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Product Copy */}
      <div className="flex flex-1 flex-col px-1.5 pt-4 pb-1.5">
        <p className="truncate text-[11.5px] font-medium tracking-[0.02em] text-[#7A6C59] [font-variant-numeric:lining-nums_tabular-nums]">
          {product.jewelleryType}
          <span aria-hidden="true" className="mx-1.5 text-[#C5A059]">
            ·
          </span>
          {product.purity.replace(' Sterling Silver', ' Silver')}
          <span aria-hidden="true" className="mx-1.5 text-[#C5A059]">
            ·
          </span>
          {product.weightGrams.toFixed(1)} g
        </p>

        <h3 className="font-display mt-1.5 text-[21px] leading-[1.2] font-medium text-[#1C1610]">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="block w-full cursor-pointer truncate text-left transition-colors hover:text-[#9A742B]"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-[#5C5042]">
          {product.shortDescription}
        </p>

        {/* Price + Actions */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between border-t border-[#ECE4D7] pt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-[16px] font-semibold text-[#1C1610] [font-variant-numeric:lining-nums_tabular-nums]">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-[12px] text-[#8E806D] line-through [font-variant-numeric:lining-nums_tabular-nums]">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
            </div>
            <span className="text-[11px] font-medium text-[#8E7A56]">
              Demo
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="h-9 cursor-pointer whitespace-nowrap rounded-lg border border-[#D4C7B2] bg-[#FAF7F2] px-2.5 text-[12px] font-medium text-[#1C1610] transition-colors hover:border-[#B08938] hover:text-[#8E6B24]"
            >
              View Details
            </button>
            <button
              type="button"
              onClick={() => onAddToBag(product)}
              className="h-9 cursor-pointer whitespace-nowrap rounded-lg bg-[#1C1610] px-2.5 text-[12px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#9A742B]"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
