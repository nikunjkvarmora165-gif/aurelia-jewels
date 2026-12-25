import { useMemo, useState, type CSSProperties, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_EDITIONS, type HeroEditionId } from '../utils/ensemble';
import { JewelryImage } from './JewelryImage';

interface HeroProps {
  onExploreCollections: () => void;
  onOpenVault: () => void;
}

const DIAMOND_STARS = [
  { top: '20%', left: '15%', size: 14, duration: '5.4s', delay: '0.4s' },
  { top: '62%', left: '10%', size: 11, duration: '4.8s', delay: '1.8s' },
  { top: '26%', left: '53%', size: 13, duration: '6.0s', delay: '0.9s' },
  { top: '18%', left: '89%', size: 12, duration: '5.1s', delay: '2.2s' },
];

export function Hero({ onExploreCollections, onOpenVault }: HeroProps) {
  const [activeEditionId, setActiveEditionId] = useState<HeroEditionId>('noir');
  const [pointer, setPointer] = useState<{
    x: number;
    y: number;
    dx: number;
    dy: number;
    active: boolean;
  }>({
    x: 68,
    y: 44,
    dx: 0,
    dy: 0,
    active: false,
  });

  const activeEdition = useMemo(
    () => HERO_EDITIONS.find((e) => e.id === activeEditionId) ?? HERO_EDITIONS[0],
    [activeEditionId]
  );

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    setPointer({
      x: nx * 100,
      y: ny * 100,
      dx: (nx - 0.5) * -14,
      dy: (ny - 0.5) * -10,
      active: true,
    });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D1AD62]/15 bg-[#0B0907]"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() =>
          setPointer((prev) => ({ ...prev, dx: 0, dy: 0, active: false }))
        }
        className="relative flex flex-col lg:block lg:min-h-[calc(100svh-68px)] lg:max-h-[820px]"
      >
        {/* Crossfading full-bleed campaign backdrop on desktop with subtle parallax + Ken Burns */}
        <div
          className="relative h-[320px] w-full overflow-hidden bg-[#0B0907] sm:h-[420px] lg:absolute lg:inset-0 lg:h-full"
          style={{
            transform: `translate3d(${pointer.dx}px, ${pointer.dy}px, 0) scale(1.03)`,
            transition: pointer.active
              ? 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)'
              : 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {HERO_EDITIONS.map((edition) => {
            const isActive = edition.id === activeEditionId;
            return (
              <div
                key={edition.id}
                aria-hidden={!isActive}
                className={`hero-edition-layer absolute inset-0 ${
                  isActive
                    ? 'scale-100 opacity-100'
                    : 'pointer-events-none scale-[1.03] opacity-0'
                }`}
              >
                <JewelryImage
                  src={edition.mobileImage}
                  alt={edition.imageAlt}
                  title={edition.headline}
                  objectPosition={edition.mobileObjectPosition}
                  eager={edition.id === 'noir'}
                  className="h-full w-full object-cover lg:hidden"
                />
                <JewelryImage
                  src={edition.image}
                  alt={edition.imageAlt}
                  title={edition.headline}
                  objectPosition={edition.objectPosition}
                  eager={edition.id === 'noir'}
                  className={`hidden h-full w-full object-cover lg:block ${
                    isActive ? 'hero-portrait-anim' : ''
                  }`}
                />
              </div>
            );
          })}

          {/* Silky left velvet scrim eliminating any seam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,#0B0907_0%,#0B0907_40%,rgba(11,9,7,0.92)_49%,rgba(11,9,7,0.28)_66%,rgba(11,9,7,0.04)_100%)] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-colors duration-700"
            style={{
              background: `radial-gradient(640px circle at 78% 42%, ${activeEdition.accentTint}, transparent 72%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0907] via-[#0B0907]/50 to-transparent lg:h-40"
          />
        </div>

        {/* Quiet architectural champagne halo rings behind portrait (desktop only) */}
        <div
          aria-hidden="true"
          className="hero-stagger pointer-events-none absolute inset-y-0 right-[-8%] z-[1] my-auto hidden h-[640px] w-[640px] rounded-full border border-dashed border-[#D1AD62]/18 lg:block"
          style={{ '--hero-delay': '180ms' } as CSSProperties}
        >
          <div className="absolute inset-8 rounded-full border border-[#E8CF93]/12" />
        </div>

        {/* Subtle editorial corner hairline accents (desktop only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-10 right-8 z-[4] hidden flex-col items-end justify-between lg:flex"
        >
          <div className="flex items-start">
            <span className="gold-line-x block h-px w-10 bg-[#D1AD62]/45" />
            <span className="gold-line-y block h-10 w-px bg-[#D1AD62]/45" />
          </div>
          <span className="gold-line-y block h-10 w-px bg-[#D1AD62]/30" />
        </div>

        {/* Quiet pointer-reactive spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] hidden transition-opacity duration-500 lg:block"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(500px circle at ${pointer.x}% ${pointer.y}%, rgba(232, 207, 147, 0.12), transparent 65%)`,
          }}
        />

        {/* Four sparse, delicate 4-point diamond starlight sparkles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] hidden lg:block"
        >
          {DIAMOND_STARS.map((star, idx) => (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              fill="#F8EED3"
              className="diamond-star absolute"
              style={
                {
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  '--twinkle-duration': star.duration,
                  '--twinkle-delay': star.delay,
                } as CSSProperties
              }
            >
              <path d="M12 1L13.9 9.5L22.5 12L13.9 14.5L12 23L10.1 14.5L1.5 12L10.1 9.5L12 1Z" />
            </svg>
          ))}
        </div>

        {/* Spacious foreground editorial copy with staggered silk entrance */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col justify-center px-6 pt-6 pb-14 sm:px-10 sm:pt-10 sm:pb-20 lg:min-h-[calc(100svh-68px)] lg:max-h-[820px] lg:px-14 lg:py-24">
          <div className="max-w-[540px]">
            <div
              role="tablist"
              aria-label="Hero campaign edition"
              className="hero-stagger mb-5 inline-flex items-center gap-1 rounded-full border border-[#D1AD62]/28 bg-[#120F0B]/80 p-1 backdrop-blur-md lg:mb-10"
              style={{ '--hero-delay': '60ms' } as CSSProperties}
            >
              {HERO_EDITIONS.map((edition) => {
                const selected = edition.id === activeEditionId;
                return (
                  <button
                    key={edition.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveEditionId(edition.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-300 ${
                      selected
                        ? 'bg-[#D1AD62] text-[#0B0907] shadow-[0_4px_16px_rgba(209,173,98,0.28)]'
                        : 'text-[#C5B9A5] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {edition.shortLabel}
                  </button>
                );
              })}
            </div>

            <div key={activeEdition.id}>
              <h1
                className="hero-stagger font-display text-[clamp(2.85rem,6.2vw,5.6rem)] leading-[0.95] font-normal tracking-[0.06em] text-[#F4EFE6]"
                style={
                  {
                    textWrap: 'balance',
                    '--hero-delay': '130ms',
                  } as CSSProperties
                }
              >
                {activeEdition.headline}
              </h1>

              {/* Delicate drawing champagne divider rule */}
              <div
                aria-hidden="true"
                className="gold-line-x mt-5 h-px w-20 bg-gradient-to-r from-[#D1AD62] to-transparent lg:mt-6 lg:w-28"
                style={{ '--line-delay': '260ms' } as CSSProperties}
              />

              <p
                className="hero-stagger font-display mt-3 text-[clamp(1.4rem,2.4vw,2.15rem)] leading-tight font-normal italic text-[#E8CF93] lg:mt-4"
                style={{ '--hero-delay': '240ms' } as CSSProperties}
              >
                {activeEdition.subheadline}
              </p>

              <p
                className="hero-stagger mt-3.5 max-w-[40ch] text-[14px] leading-[1.7] text-[#D8CEBE] lg:mt-5 lg:text-[15px] lg:leading-[1.8]"
                style={{ '--hero-delay': '340ms' } as CSSProperties}
              >
                {activeEdition.description}
              </p>
            </div>

            <div
              className="hero-stagger mt-7 flex flex-wrap items-center gap-6 lg:mt-10"
              style={{ '--hero-delay': '440ms' } as CSSProperties}
            >
              <button
                type="button"
                onClick={onExploreCollections}
                className="btn-gold-shimmer inline-flex h-12 shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg px-8 text-[12px] font-semibold tracking-[0.16em]"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenVault}
                className="cursor-pointer whitespace-nowrap text-[13px] font-medium tracking-[0.06em] text-[#E4DACB] underline decoration-[#D1AD62]/50 underline-offset-8 transition-colors hover:text-[#E8CF93]"
              >
                Build Your Set
              </button>
            </div>
          </div>

          {/* Quiet animated scroll cue at bottom center (desktop only) */}
          <button
            type="button"
            onClick={onOpenVault}
            aria-label="Scroll to Bespoke Set Builder"
            className="hero-stagger absolute bottom-7 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-2.5 text-[#C5B9A5]/75 transition-colors hover:text-[#E8CF93] lg:flex"
            style={{ '--hero-delay': '620ms' } as CSSProperties}
          >
            <span className="text-[9.5px] font-medium tracking-[0.32em] uppercase">
              Scroll
            </span>
            <span className="relative h-9 w-px overflow-hidden bg-[#D1AD62]/20">
              <span className="scroll-thread-pulse absolute inset-x-0 top-0 h-full bg-gradient-to-b from-transparent via-[#E8CF93] to-transparent" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
