import { ArrowRight } from 'lucide-react';
import {
  JEWELLERY_CATEGORIES,
  type JewelleryCategoryId,
} from '../data/showroomData';
import type { Product } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { JewelryImage } from './JewelryImage';

interface ShowroomDirectoryProps {
  catalog: Product[];
  onOpenCategory: (categoryId: JewelleryCategoryId, subcategory?: string) => void;
  onOpenFullShowroom: () => void;
}

export function ShowroomDirectory({
  catalog,
  onOpenCategory,
  onOpenFullShowroom,
}: ShowroomDirectoryProps) {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.05);

  return (
    <section
      id="showroom-categories"
      ref={sectionRef}
      className="border-b border-[#E6DCCA] bg-[#FAF7F2] py-24 text-[#1C1610] sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className={`reveal-item ${isVisible ? 'is-visible' : ''}`}>
          {/* Section header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E4D9C6] pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[12px] font-semibold tracking-[0.2em] text-[#9A742B] uppercase">
                Complete Indian Jewellery Showroom
              </p>
              <h2 className="font-display mt-2.5 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] font-normal text-[#1C1610] [font-variant-numeric:lining-nums_tabular-nums]">
                Explore All 10 Jewellery Categories
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#5C5042]">
                Browse 20+ distinct designs across every major category—from bridal rani haars and antique kadas to 925 sterling silver payals, mangalsutras, and daily-wear rings.
              </p>
            </div>

            <div className="flex flex-col items-start gap-2 md:items-end">
              <button
                type="button"
                onClick={onOpenFullShowroom}
                className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#1C1610] px-5 text-[12.5px] font-medium tracking-[0.04em] text-[#FAF7F2] transition-colors hover:bg-[#9A742B]"
              >
                <span>Open Full Showroom ({catalog.length})</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-[11.5px] text-[#7A6C59]">
                Demo Data · Placeholder specs &amp; sample ₹ pricing
              </span>
            </div>
          </div>

          {/* 10 Category Cards */}
          <div className={`reveal-stagger ${isVisible ? 'is-visible' : ''} mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5`}>
            {JEWELLERY_CATEGORIES.map((category) => {
              const count = catalog.filter(
                (p) => p.jewelleryCategory === category.id
              ).length;

              return (
                <article
                  key={category.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD5C5] bg-white p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059] hover:shadow-[0_18px_36px_-18px_rgba(28,22,16,0.2)]"
                >
                  <button
                    type="button"
                    onClick={() => onOpenCategory(category.id)}
                    aria-label={`Open ${category.label} collection (${count} products)`}
                    className="image-glint relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl bg-[#F4EFE6] text-left"
                  >
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                      <JewelryImage
                        src={category.heroImage}
                        alt={`${category.label} collection showcase`}
                        title={category.label}
                        objectPosition={category.heroPosition}
                      />
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col px-1.5 pt-3.5 pb-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-[22px] leading-tight font-medium text-[#1C1610]">
                        <button
                          type="button"
                          onClick={() => onOpenCategory(category.id)}
                          className="cursor-pointer text-left transition-colors hover:text-[#9A742B]"
                        >
                          {category.label}
                        </button>
                      </h3>
                      <span className="shrink-0 text-[11.5px] font-medium text-[#8A7654] [font-variant-numeric:lining-nums_tabular-nums]">
                        {count} items
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-[#5C5042]">
                      {category.tagline}
                    </p>

                    <button
                      type="button"
                      onClick={() => onOpenCategory(category.id)}
                      className="mt-auto inline-flex cursor-pointer items-center gap-1.5 pt-3 text-[12px] font-semibold text-[#9A742B] transition-colors hover:text-[#1C1610]"
                    >
                      <span>View {category.shortLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
