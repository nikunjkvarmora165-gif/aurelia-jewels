import { Heart } from 'lucide-react';
import type { Product } from '../data/catalog';
import { formatINR } from '../utils/commerce';
import { JewelryImage } from './JewelryImage';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onToggleSave: (productId: string) => void;
  onInspect: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  delayMs?: number;
  visible?: boolean;
}

export function ProductCard({
  product,
  isSaved,
  onToggleSave,
  onInspect,
  onAddToBag,
  delayMs = 0,
  visible = true,
}: ProductCardProps) {
  return (
    <article
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-item ${
        visible ? 'is-visible' : ''
      } group flex flex-col overflow-hidden rounded-2xl border border-[#F4EFE6]/10 bg-[#13100C] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#D1AD62]/45 hover:shadow-xl hover:shadow-black/45 sm:p-3.5`}
    >
      {/* Image container (strictly uniform 4:3, nested radius r_inner = 16px - ~4px -> 12px) */}
      <div className="image-glint relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0E0B08]">
        <button
          type="button"
          onClick={() => onInspect(product)}
          aria-label={`View details for ${product.name}`}
          className="block h-full w-full cursor-pointer overflow-hidden text-left"
        >
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]">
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

        {/* Wishlist toggle affordance */}
        <button
          type="button"
          onClick={() => onToggleSave(product.id)}
          aria-label={
            isSaved
              ? `Remove ${product.name} from saved pieces`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={isSaved}
          className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#0B0907]/75 text-[#F4EFE6] backdrop-blur-sm transition-colors hover:bg-[#0B0907] hover:text-[#E8CF93]"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isSaved ? 'fill-[#D1AD62] text-[#D1AD62]' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Clean unboxed editorial metadata */}
      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2.5 sm:px-3 sm:pt-5 sm:pb-3">
        <p className="text-[12px] tracking-[0.04em] text-[#C5B9A5]">
          <span>{product.purity}</span>
          <span aria-hidden="true" className="mx-2 text-[#D1AD62]/50">
            ·
          </span>
          <span className="tabular-nums">{product.weightGrams.toFixed(1)} g</span>
          {product.tag && (
            <>
              <span aria-hidden="true" className="mx-2 text-[#D1AD62]/50">
                ·
              </span>
              <span className="text-[#D1AD62]">{product.tag}</span>
            </>
          )}
        </p>

        <h3 className="font-display mt-2.5 text-[23px] leading-[1.2] font-normal text-[#F4EFE6]">
          <button
            type="button"
            onClick={() => onInspect(product)}
            className="cursor-pointer text-left transition-colors hover:text-[#E8CF93]"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#C5B9A5]">
          {product.shortDescription}
        </p>

        {/* Baseline-aligned price & actions */}
        <div className="mt-auto pt-5">
          <div className="flex items-baseline gap-2.5 border-t border-[#F4EFE6]/10 pt-4">
            <span className="text-[16px] font-medium text-[#F4EFE6] tabular-nums">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-[13px] text-[#C5B9A5]/70 line-through tabular-nums">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="h-10 cursor-pointer rounded-lg border border-[#F4EFE6]/20 bg-transparent px-3 text-[12.5px] font-medium text-[#F4EFE6] transition-colors hover:border-[#D1AD62]/60 hover:text-[#E8CF93]"
            >
              View Piece
            </button>
            <button
              type="button"
              onClick={() => onAddToBag(product)}
              className="btn-gold-shimmer h-10 cursor-pointer rounded-lg px-3 text-[12.5px] font-semibold"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
