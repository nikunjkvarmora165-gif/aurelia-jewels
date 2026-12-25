import { ArrowRight } from 'lucide-react';
import { WEDDING_SPOTLIGHT_MEDIA, type CategoryId } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { JewelryImage } from './JewelryImage';

interface WeddingSpotlightProps {
  onSelectCategory: (category: CategoryId) => void;
}

export function WeddingSpotlight({ onSelectCategory }: WeddingSpotlightProps) {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.08);

  const navigateTo = (category: CategoryId) => {
    onSelectCategory(category);
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="wedding-edit"
      ref={sectionRef}
      className="border-b border-[#D1AD62]/14 bg-[#0D0A07] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div
          className={`reveal-item ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.2em] text-[#D1AD62] uppercase">
                The Wedding House
              </p>
              <h2 className="font-display mt-2.5 text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] font-normal text-[#F4EFE6]">
                Bridal &amp; Groom Collections
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigateTo('wedding')}
              className="inline-flex cursor-pointer items-center gap-2 self-start whitespace-nowrap text-[13px] font-medium text-[#E8CF93] underline decoration-[#D1AD62]/50 underline-offset-4 transition-colors hover:text-[#F4EFE6] md:self-auto"
            >
              <span>Explore All Wedding Pieces</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 3-card asymmetric Wedding Showcase */}
          <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
            {/* Couple Wedding Suite (wider feature card) */}
            <button
              type="button"
              onClick={() => navigateTo(WEDDING_SPOTLIGHT_MEDIA.couple.targetCategory)}
              className="group relative flex min-h-[340px] cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border border-[#D1AD62]/25 bg-[#13100C] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D1AD62]/55 sm:min-h-[380px] sm:p-8 lg:col-span-6"
            >
              <div className="absolute inset-0">
                <JewelryImage
                  src={WEDDING_SPOTLIGHT_MEDIA.couple.image}
                  alt={WEDDING_SPOTLIGHT_MEDIA.couple.alt}
                  title={WEDDING_SPOTLIGHT_MEDIA.couple.title}
                  objectPosition="center center"
                  className="group-hover:scale-[1.045]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0907] via-[#0B0907]/62 to-transparent"
                />
              </div>

              <div className="relative z-10 max-w-md">
                <p className="text-[11.5px] font-medium tracking-[0.18em] text-[#E8CF93] uppercase">
                  For Both Bride &amp; Groom
                </p>
                <h3 className="font-display mt-2 text-[30px] leading-[1.1] font-normal text-[#F4EFE6] sm:text-[34px]">
                  {WEDDING_SPOTLIGHT_MEDIA.couple.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#D8CEBE]">
                  {WEDDING_SPOTLIGHT_MEDIA.couple.subtitle}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-[#E8CF93]">
                  <span>Shop Wedding Collection</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>

            {/* Bridal Trousseau card */}
            <button
              type="button"
              onClick={() => navigateTo(WEDDING_SPOTLIGHT_MEDIA.bridal.targetCategory)}
              className="group relative flex min-h-[320px] cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border border-[#F4EFE6]/12 bg-[#13100C] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D1AD62]/50 sm:min-h-[380px] sm:p-7 lg:col-span-3"
            >
              <div className="absolute inset-0">
                <JewelryImage
                  src={WEDDING_SPOTLIGHT_MEDIA.bridal.image}
                  alt={WEDDING_SPOTLIGHT_MEDIA.bridal.alt}
                  title={WEDDING_SPOTLIGHT_MEDIA.bridal.title}
                  objectPosition="center 22%"
                  className="group-hover:scale-[1.055]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0907] via-[#0B0907]/75 to-transparent"
                />
              </div>

              <div className="relative z-10">
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#E8CF93] uppercase">
                  For the Bride
                </p>
                <h3 className="font-display mt-1.5 text-[27px] leading-[1.12] font-normal text-[#F4EFE6]">
                  {WEDDING_SPOTLIGHT_MEDIA.bridal.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#D8CEBE]">
                  Rani haars, chandbalis &amp; 22K kundan bangle sets.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#E8CF93]">
                  <span>View Bridal</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>

            {/* Royal Groom Edit card */}
            <button
              type="button"
              onClick={() => navigateTo(WEDDING_SPOTLIGHT_MEDIA.groom.targetCategory)}
              className="group relative flex min-h-[320px] cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border border-[#F4EFE6]/12 bg-[#13100C] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D1AD62]/50 sm:min-h-[380px] sm:p-7 lg:col-span-3"
            >
              <div className="absolute inset-0">
                <JewelryImage
                  src="/src/assets/images/groom_gold_kada_ring_1798169098022.jpg"
                  alt="Hand-engraved 22K gold groom kada, solitaire diamond signet ring, and curb chain"
                  title={WEDDING_SPOTLIGHT_MEDIA.groom.title}
                  objectPosition="center 26%"
                  className="group-hover:scale-[1.055]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0907] via-[#0B0907]/75 to-transparent"
                />
              </div>

              <div className="relative z-10">
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#E8CF93] uppercase">
                  For the Groom
                </p>
                <h3 className="font-display mt-1.5 text-[27px] leading-[1.12] font-normal text-[#F4EFE6]">
                  {WEDDING_SPOTLIGHT_MEDIA.groom.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#D8CEBE]">
                  Kantha sets, kalgis, brooches &amp; 22K gold kadas.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#E8CF93]">
                  <span>View Groom</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
