import { useMemo, useState } from 'react';
import { Check, Eye, Shuffle, ShoppingBag, Sparkles } from 'lucide-react';
import type { Product } from '../data/catalog';
import { formatINR } from '../utils/commerce';
import {
  ENSEMBLE_MODES,
  calculateEnsembleSummary,
  getDefaultEnsemble,
  getEnsembleMode,
  getSlotOptions,
  type EnsembleModeId,
  type EnsembleSlotId,
} from '../utils/ensemble';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { JewelryImage } from './JewelryImage';

interface BespokeSetBuilderProps {
  catalog: Product[];
  onAddEnsembleToBag: (products: Product[]) => void;
  onViewProductDetails: (product: Product) => void;
  onOpenFullShowroom: () => void;
}

export function BespokeSetBuilder({
  catalog,
  onAddEnsembleToBag,
  onViewProductDetails,
  onOpenFullShowroom,
}: BespokeSetBuilderProps) {
  const [modeId, setModeId] = useState<EnsembleModeId>('noir-diamonds');
  const [activeSlotId, setActiveSlotId] = useState<EnsembleSlotId | null>(null);
  const [shuffleTick, setShuffleTick] = useState(0);
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.08);

  const [selectionsByMode, setSelectionsByMode] = useState<
    Record<EnsembleModeId, Record<EnsembleSlotId, Product | null>>
  >(() => ({
    'noir-diamonds': getDefaultEnsemble(catalog, 'noir-diamonds'),
    'royal-gold': getDefaultEnsemble(catalog, 'royal-gold'),
  }));

  const activeMode = useMemo(() => getEnsembleMode(modeId), [modeId]);
  const selectedMap = selectionsByMode[modeId];
  const selectedProducts = useMemo(
    () =>
      activeMode.slots
        .map((slot) => selectedMap[slot.id])
        .filter((p): p is Product => Boolean(p)),
    [activeMode, selectedMap]
  );

  const summary = useMemo(
    () => calculateEnsembleSummary(selectedProducts),
    [selectedProducts]
  );

  const handleSelectMode = (nextMode: EnsembleModeId) => {
    setModeId(nextMode);
    setActiveSlotId(null);
  };

  const handlePickPiece = (slotId: EnsembleSlotId, product: Product) => {
    setSelectionsByMode((prev) => ({
      ...prev,
      [modeId]: {
        ...prev[modeId],
        [slotId]: product,
      },
    }));
  };

  const handleShuffleSet = () => {
    const nextTick = shuffleTick + 1;
    setShuffleTick(nextTick);
    setSelectionsByMode((prev) => {
      const updated = { ...prev[modeId] };
      activeMode.slots.forEach((slot, idx) => {
        const opts = getSlotOptions(catalog, modeId, slot.id, 4);
        if (opts.length > 0) {
          updated[slot.id] = opts[(nextTick + idx) % opts.length];
        }
      });
      return {
        ...prev,
        [modeId]: updated,
      };
    });
  };

  return (
    <section
      id="bespoke-vault"
      ref={sectionRef}
      className={`relative overflow-hidden border-b border-[#D1AD62]/15 py-24 transition-colors duration-700 sm:py-32 ${activeMode.surfaceClass}`}
    >
      {/* Subtle architectural corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full opacity-20 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: activeMode.accentHex }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header bar + mood switcher */}
        <div className="flex flex-col gap-6 border-b border-[#F4EFE6]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[600px]">
            <p className="inline-flex items-center gap-2 text-[11.5px] font-medium tracking-[0.26em] text-[#E8CF93] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeMode.eyebrow}</span>
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,4vw,3.35rem)] leading-[1.05] font-normal text-[#F4EFE6]">
              {activeMode.headline}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#C5B9A5]">
              {activeMode.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Ensemble style palette"
              className="inline-flex items-center gap-1 rounded-full border border-[#D1AD62]/30 bg-[#0B0907]/75 p-1"
            >
              {ENSEMBLE_MODES.map((mode) => {
                const selected = mode.id === modeId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectMode(mode.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-[12px] font-medium tracking-[0.1em] uppercase transition-all ${
                      selected
                        ? 'bg-[#D1AD62] text-[#0B0907]'
                        : 'text-[#C5B9A5] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleShuffleSet}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#E8CF93]/35 bg-[#14110D] px-4 text-[12px] font-medium tracking-[0.08em] text-[#E8CF93] transition-colors hover:border-[#E8CF93] hover:bg-[#1E1912]"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Shuffle Look</span>
            </button>
          </div>
        </div>

        {/* Main 2-column studio grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Matching Royal Muse portrait + Live Summary Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D1AD62]/28 bg-[#0B0907] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[4/3.45] w-full overflow-hidden">
                <JewelryImage
                  key={activeMode.portrait}
                  src={activeMode.portrait}
                  alt={activeMode.portraitAlt}
                  objectPosition="50% 18%"
                  className="hero-portrait-anim h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B0907] via-[#0B0907]/70 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10.5px] font-medium tracking-[0.22em] text-[#E8CF93] uppercase">
                      Styled On The Royal Muse
                    </p>
                    <p className="font-display mt-0.5 text-[24px] leading-tight text-[#F4EFE6]">
                      {activeMode.label}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#E8CF93]/40 bg-[#0B0907]/70 px-3 py-1 text-[11px] font-medium text-[#E8CF93] backdrop-blur-sm">
                    {summary.itemCount} Pieces
                  </span>
                </div>
              </div>

              {/* Live Calculated Ensemble Summary */}
              <div className="border-t border-[#D1AD62]/20 p-6">
                <div className="grid grid-cols-2 gap-4 border-b border-[#F4EFE6]/10 pb-5">
                  <div>
                    <p className="text-[11px] tracking-[0.14em] text-[#A89C89] uppercase">
                      Total Est. Weight
                    </p>
                    <p className="[font-variant-numeric:lining-nums_tabular-nums] mt-1 font-display text-[26px] leading-none text-[#F4EFE6]">
                      {summary.totalWeightGrams.toFixed(1)} g
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] tracking-[0.14em] text-[#A89C89] uppercase">
                      Complete Set Total
                    </p>
                    <p className="[font-variant-numeric:lining-nums_tabular-nums] mt-1 font-display text-[26px] leading-none text-[#E8CF93]">
                      {formatINR(summary.totalPriceINR)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-[12px] text-[#C5B9A5]">
                  <span>Est. 3% GST included ({formatINR(summary.estimatedGstINR)})</span>
                  <span className="rounded border border-[#D1AD62]/30 px-2 py-0.5 text-[10px] tracking-[0.12em] text-[#E8CF93] uppercase">
                    Demo Pricing
                  </span>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onAddEnsembleToBag(selectedProducts)}
                    className="btn-gold-shimmer inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 text-[12px] font-semibold tracking-[0.14em] uppercase"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Add Full Set ({summary.itemCount})</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenFullShowroom}
                    className="inline-flex h-12 cursor-pointer items-center justify-center rounded-lg border border-[#F4EFE6]/20 px-5 text-[12px] font-medium tracking-[0.06em] text-[#E4DACB] transition-colors hover:border-[#E8CF93]/60 hover:text-[#E8CF93]"
                  >
                    Full Showroom
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 5 Interactive Slots */}
          <div className={`reveal-stagger ${isVisible ? 'is-visible' : ''} flex flex-col gap-3.5 lg:col-span-7`}>
            {activeMode.slots.map((slot, slotIdx) => {
              const isExpanded = activeSlotId === slot.id;
              const current = selectedMap[slot.id];
              const options = getSlotOptions(catalog, modeId, slot.id, 4);

              return (
                <div
                  key={`${modeId}-${slot.id}`}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isExpanded
                      ? 'border-[#D1AD62]/55 bg-[#14110D]/95 shadow-[0_12px_32px_rgba(0,0,0,0.3)]'
                      : 'border-[#F4EFE6]/12 bg-[#110F0C]/75 hover:border-[#D1AD62]/35'
                  }`}
                >
                  {/* Slot summary header */}
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setActiveSlotId(isExpanded ? null : slot.id)}
                    className="flex w-full cursor-pointer items-center gap-4 p-4 text-left sm:p-5"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[12px] font-semibold [font-variant-numeric:lining-nums_tabular-nums] ${
                        isExpanded
                          ? 'border-[#D1AD62] bg-[#D1AD62] text-[#0B0907]'
                          : 'border-[#D1AD62]/35 bg-[#0B0907] text-[#E8CF93]'
                      }`}
                    >
                      {slotIdx + 1}
                    </span>

                    {current && (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#D1AD62]/25 bg-[#0B0907]">
                        <JewelryImage
                          src={current.image}
                          alt={current.name}
                          objectPosition={current.imageStyle?.position}
                          scale={current.imageStyle?.scale}
                          filter={current.imageStyle?.filter}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium tracking-[0.18em] text-[#D1AD62] uppercase">
                        {slot.label}
                      </p>
                      <p className="mt-0.5 truncate font-display text-[20px] leading-snug text-[#F4EFE6]">
                        {current?.name ?? 'Select a piece'}
                      </p>
                      {current && (
                        <p className="mt-0.5 text-[12px] text-[#B8AC99]">
                          {current.purity} · {current.weightGrams.toFixed(1)} g
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="[font-variant-numeric:lining-nums_tabular-nums] text-[15px] font-medium text-[#E8CF93]">
                        {current ? formatINR(current.price) : '—'}
                      </span>
                      <span className="text-[11px] tracking-[0.1em] text-[#A89C89] uppercase">
                        {isExpanded ? 'Selecting' : 'Swap'}
                      </span>
                    </div>
                  </button>

                  {/* Expanded 4-option picker */}
                  {isExpanded && (
                    <div className="animate-panel border-t border-[#F4EFE6]/10 px-4 pt-4 pb-5 sm:px-5">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {options.map((option) => {
                          const isSelected = current?.id === option.id;
                          return (
                            <div
                              key={option.id}
                              className={`group flex items-center gap-3 rounded-xl border p-2.5 transition-all ${
                                isSelected
                                  ? 'border-[#D1AD62] bg-[#1D1811]'
                                  : 'border-[#F4EFE6]/10 bg-[#0D0B09] hover:border-[#D1AD62]/45'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => handlePickPiece(slot.id, option)}
                                className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                              >
                                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#F4EFE6]/10">
                                  <JewelryImage
                                    src={option.image}
                                    alt={option.name}
                                    objectPosition={option.imageStyle?.position}
                                    scale={option.imageStyle?.scale}
                                    filter={option.imageStyle?.filter}
                                    className="h-full w-full object-cover"
                                  />
                                  {isSelected && (
                                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#D1AD62] text-[#0B0907]">
                                      <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                                    </span>
                                  )}
                                </div>

                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-[13px] font-medium text-[#F4EFE6]">
                                    {option.name}
                                  </p>
                                  <p className="mt-0.5 text-[11.5px] text-[#A89C89]">
                                    {option.weightGrams.toFixed(1)} g · {option.material}
                                  </p>
                                  <p className="[font-variant-numeric:lining-nums_tabular-nums] mt-0.5 text-[12.5px] font-semibold text-[#E8CF93]">
                                    {formatINR(option.price)}
                                  </p>
                                </div>
                              </button>

                              <button
                                type="button"
                                onClick={() => onViewProductDetails(option)}
                                aria-label={`Inspect ${option.name}`}
                                title="View full details"
                                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#F4EFE6]/15 text-[#C5B9A5] transition-colors hover:border-[#D1AD62] hover:text-[#E8CF93]"
                              >
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
