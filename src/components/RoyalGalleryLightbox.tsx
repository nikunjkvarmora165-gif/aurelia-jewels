import { useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { RoyalCampaignId, RoyalGalleryItem } from '../data/royalMuse';
import { JewelryImage } from './JewelryImage';

interface RoyalGalleryLightboxProps {
  items: RoyalGalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onShopCampaign: (campaignId: RoyalCampaignId) => void;
}

export function RoyalGalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  onShopCampaign,
}: RoyalGalleryLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  const canShopLook = current.campaignId !== 'atelier';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${current.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="animate-modal relative grid max-h-[92vh] w-full max-w-[1040px] overflow-hidden rounded-2xl border border-[#D1AD62]/30 bg-[#0F0C09] shadow-2xl lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery preview"
          className="absolute top-3.5 right-3.5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/20 bg-[#0B0907]/80 text-[#F4EFE6] backdrop-blur-sm transition-colors hover:border-[#D1AD62] hover:text-[#E8CF93]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Image frame */}
        <div className="relative flex min-h-[300px] items-center justify-center bg-[#070504] lg:col-span-7">
          <div
            className={`relative w-full overflow-hidden ${
              current.aspect === 'portrait'
                ? 'h-[420px] sm:h-[520px] lg:h-[620px]'
                : 'h-[280px] sm:h-[400px] lg:h-[540px]'
            }`}
          >
            <JewelryImage
              src={current.image}
              alt={current.imageAlt}
              title={current.title}
              objectPosition={current.objectPosition}
              eager
              className="h-full w-full object-cover"
            />
          </div>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous gallery image"
            className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0B0907]/75 text-[#F4EFE6] backdrop-blur-sm transition-colors hover:border-[#D1AD62] hover:text-[#E8CF93]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next gallery image"
            className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0B0907]/75 text-[#F4EFE6] backdrop-blur-sm transition-colors hover:border-[#D1AD62] hover:text-[#E8CF93]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Editorial caption column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="text-[11.5px] font-medium tracking-[0.2em] text-[#D1AD62] uppercase tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · {current.campaignLabel}
            </p>
            <h3 className="font-display mt-4 text-[30px] leading-[1.1] font-normal text-[#F4EFE6] sm:text-[34px]">
              {current.title}
            </h3>
            <div className="hairline-gold my-5 h-px w-20" aria-hidden="true" />
            <p className="text-[14.5px] leading-[1.72] text-[#C5B9A5]">
              {current.caption}
            </p>
            <p className="mt-5 text-[12px] leading-relaxed text-[#9C907D]">
              Original AI-generated fictional campaign photography featuring The Royal Muse for Aurelia Jewels.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#F4EFE6]/10 pt-5">
            {canShopLook && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShopCampaign(current.campaignId as RoyalCampaignId);
                }}
                className="btn-gold-shimmer inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 text-[12.5px] font-semibold tracking-[0.06em]"
              >
                <span>Shop This Look</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#F4EFE6]/20 px-5 text-[12.5px] font-medium text-[#F4EFE6] transition-colors hover:border-[#D1AD62]/60"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
