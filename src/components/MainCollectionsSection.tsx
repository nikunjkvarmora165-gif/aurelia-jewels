import { ArrowRight } from 'lucide-react';
import {
  MAIN_COLLECTIONS,
  type MainCollectionId,
} from '../data/showroomData';
import type { Product } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { JewelryImage } from './JewelryImage';

interface MainCollectionsSectionProps {
  catalog: Product[];
  onOpenCollection: (collectionId: MainCollectionId) => void;
}

export function MainCollectionsSection({
  catalog,
  onOpenCollection,
}: MainCollectionsSectionProps) {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.04);

  return (
    <section
      id="main-collections"
      ref={sectionRef}
      className="border-b border-[#E6DCCA] bg-white py-24 text-[#1C1610] sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className={`reveal-item ${isVisible ? 'is-visible' : ''}`}>
          {/* Section Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#EAE0D0] pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.2em] text-[#9A742B] uppercase">
                Curated Showroom Edits
              </p>
              <h2 className="font-display mt-2.5 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#1C1610] [font-variant-numeric:lining-nums_tabular-nums]">
                10 Signature Collections
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-[#5C5042]">
              Dedicated edits across Gold, Silver, Diamond, Platinum, Bridal, Men’s, Kids, Daily Wear, New Arrivals, and Best Sellers.
            </p>
          </div>

          {/* All 10 Main Collection Banners */}
          <div className={`reveal-stagger ${isVisible ? 'is-visible' : ''} mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5`}>
            {MAIN_COLLECTIONS.map((col) => {
              const count = catalog.filter((p) =>
                p.collections.includes(col.id)
              ).length;

              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => onOpenCollection(col.id)}
                  className="image-glint group relative flex min-h-[210px] cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border border-[#DFD5C5] bg-[#1C1610] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059] hover:shadow-xl"
                >
                  <div className="absolute inset-0">
                    <JewelryImage
                      src={col.heroImage}
                      alt={col.label}
                      title={col.label}
                      objectPosition={col.heroPosition}
                      className="group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0D0A07] via-[#0D0A07]/62 to-transparent"
                    />
                  </div>
                  <div className="relative z-10">
                    <p className="text-[10.5px] font-medium tracking-[0.16em] text-[#E8CF93] uppercase">
                      {col.eyebrow}
                    </p>
                    <h3 className="font-display mt-1 text-[22px] leading-[1.15] font-normal text-[#F4EFE6]">
                      {col.label}
                    </h3>
                    <div className="mt-2.5 flex items-center justify-between text-[11.5px] text-[#DED3C1]">
                      <span className="[font-variant-numeric:lining-nums_tabular-nums]">
                        {count} pieces
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#E8CF93] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
