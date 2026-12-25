import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ATELIER_MEDIA, ATELIER_PILLARS } from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { JewelryImage } from './JewelryImage';

interface AtelierSectionProps {
  onOpenAppointment: () => void;
}

export function AtelierSection({ onOpenAppointment }: AtelierSectionProps) {
  const [activePillarId, setActivePillarId] = useState(ATELIER_PILLARS[0].id);
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.1);

  const activePillar =
    ATELIER_PILLARS.find((p) => p.id === activePillarId) ?? ATELIER_PILLARS[0];

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="bg-[#F3EDE2] py-20 text-[#181410] sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div
          className={`reveal-item ${
            isVisible ? 'is-visible' : ''
          } grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14`}
        >
          {/* Left framed showcase image + quantitative proof row */}
          <div className="flex flex-col justify-center gap-7 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#181410]/15 bg-[#13100C] shadow-lg shadow-[#181410]/10">
              <JewelryImage
                src={ATELIER_MEDIA.showcase}
                alt={ATELIER_MEDIA.alt}
                title="Emerald Diamond Parure"
                objectPosition="center 42%"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-[#181410]/15 pt-6">
              <div>
                <p className="font-display text-[32px] leading-none text-[#181410] [font-variant-numeric:lining-nums_tabular-nums] sm:text-[36px]">
                  100%
                </p>
                <p className="mt-1.5 text-[12px] leading-snug text-[#4E453A]">
                  BIS hallmarked HUID gold
                </p>
              </div>
              <div>
                <p className="font-display text-[32px] leading-none text-[#181410] [font-variant-numeric:lining-nums_tabular-nums] sm:text-[36px]">
                  15 Days
                </p>
                <p className="mt-1.5 text-[12px] leading-snug text-[#4E453A]">
                  Effortless return window
                </p>
              </div>
              <div>
                <p className="font-display text-[32px] leading-none text-[#181410] [font-variant-numeric:lining-nums_tabular-nums] sm:text-[36px]">
                  ₹0
                </p>
                <p className="mt-1.5 text-[12px] leading-snug text-[#4E453A]">
                  Insured India delivery
                </p>
              </div>
            </div>
          </div>

          {/* Right editorial story & interactive pillar tabs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#8A6D31] uppercase">
              Craftsmanship &amp; Transparency
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-normal text-[#181410]">
              Fine Jewellery Bought With Certainty
            </h2>

            <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.7] text-[#4A4136]">
              Acquiring heirloom jewellery online should feel as assured as
              visiting a private showroom in person. Explore the placeholder
              standards, pricing breakup, and styling workflow ready for live
              store inventory.
            </p>

            {/* Interactive pillar tabs */}
            <div
              role="tablist"
              aria-label="Aurelia Jewels craftsmanship standards"
              className="mt-8 flex flex-wrap gap-2 border-b border-[#181410]/15 pb-3"
            >
              {ATELIER_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-[12.5px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#181410] text-[#F3EDE2]'
                        : 'text-[#4E453A] hover:bg-[#181410]/8 hover:text-[#181410]'
                    }`}
                  >
                    {pillar.label}
                  </button>
                );
              })}
            </div>

            <div key={activePillar.id} className="animate-panel mt-7">
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#8A6D31] uppercase">
                {activePillar.eyebrow}
              </p>
              <h3 className="font-display mt-2 text-[28px] leading-[1.16] font-normal text-[#181410] sm:text-[31px]">
                {activePillar.title}
              </h3>
              <p className="mt-3 max-w-[58ch] text-[14.5px] leading-[1.7] text-[#4A4136]">
                {activePillar.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activePillar.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] text-[#2A231C]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6D31]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenAppointment}
                className="inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-lg bg-[#181410] px-7 text-[13px] font-medium tracking-[0.05em] text-[#F3EDE2] transition-colors hover:bg-[#2E261E]"
              >
                <span>Schedule Private Consultation</span>
                <ArrowRight className="h-4 w-4 text-[#D1AD62]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
