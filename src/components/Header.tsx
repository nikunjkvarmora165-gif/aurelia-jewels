import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { CategoryId } from '../data/catalog';

import {
  JEWELLERY_CATEGORIES,
  type JewelleryCategoryId,
} from '../data/showroomData';
import { ScrollProgressBar } from './ScrollProgressBar';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onGoHome: () => void;
  onOpenShowroom: () => void;
  onOpenShowroomCategory: (categoryId: JewelleryCategoryId) => void;
  onNavigateCategory: (category: CategoryId) => void;
  onOpenAppointment: () => void;
}

export function Header({
  bagCount,
  onOpenBag,
  onGoHome,
  onOpenShowroom,
  onOpenShowroomCategory,
  onNavigateCategory,
  onOpenAppointment,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (category?: CategoryId, sectionId?: string) => {
    setMenuOpen(false);
    if (category) {
      onNavigateCategory(category);
      return;
    }
    if (sectionId) {
      onGoHome();
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#D1AD62]/20 bg-[#0B0907]/95 backdrop-blur-md'
            : 'border-b border-[#F4EFE6]/10 bg-[#0B0907]/88 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1360px] items-center justify-between gap-3 px-4 sm:h-[68px] sm:gap-8 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onGoHome();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display shrink-0 whitespace-nowrap text-[16px] font-medium tracking-[0.12em] text-[#F4EFE6] uppercase transition-colors hover:text-[#E8CF93] sm:text-[24px] sm:tracking-[0.18em]"
          >
            Aurelia Jewels
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            <button
              type="button"
              onClick={() => handleLinkClick(undefined, 'meet-our-muse')}
              className="shrink-0 cursor-pointer whitespace-nowrap text-[13px] font-medium tracking-[0.06em] text-[#E8CF93] transition-colors hover:text-[#F4EFE6]"
            >
              Royal Muse
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(undefined, 'bespoke-vault')}
              className="shrink-0 cursor-pointer whitespace-nowrap text-[13px] font-medium tracking-[0.06em] text-[#C5B9A5] transition-colors hover:text-[#F4EFE6]"
            >
              Set Builder
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenShowroom();
              }}
              className="shrink-0 cursor-pointer whitespace-nowrap text-[13px] font-medium tracking-[0.06em] text-[#C5B9A5] transition-colors hover:text-[#F4EFE6]"
            >
              Showroom
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('bridal')}
              className="shrink-0 cursor-pointer whitespace-nowrap text-[13px] font-medium tracking-[0.06em] text-[#C5B9A5] transition-colors hover:text-[#F4EFE6]"
            >
              Bridal
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(undefined, 'atelier')}
              className="shrink-0 cursor-pointer whitespace-nowrap text-[13px] font-medium tracking-[0.06em] text-[#C5B9A5] transition-colors hover:text-[#F4EFE6]"
            >
              Atelier
            </button>
          </nav>

          {/* Zone 3: Single primary action (Shopping Bag) + mobile menu trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag, ${bagCount} items`}
              className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D1AD62]/45 bg-[#13100C] px-2.5 text-[12px] font-medium tracking-[0.03em] text-[#F4EFE6] transition-colors hover:border-[#E8CF93] hover:bg-[#1B1712] sm:h-10 sm:gap-2 sm:px-4 sm:text-[13px]"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#D1AD62] sm:h-4 sm:w-4" aria-hidden="true" />
              <span className="tabular-nums">Bag ({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#F4EFE6]/15 text-[#F4EFE6] transition-colors hover:border-[#D1AD62]/60 md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <ScrollProgressBar />
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="animate-drawer relative ml-auto flex h-full w-[min(320px,86vw)] flex-col justify-between rounded-l-2xl border-l border-[#D1AD62]/25 bg-[#0F0C09] p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 pb-5">
                <span className="font-display text-xl tracking-[0.16em] text-[#F4EFE6] uppercase">
                  Aurelia
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#C5B9A5] hover:bg-[#1B1712] hover:text-[#F4EFE6]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 flex max-h-[60vh] flex-col gap-0.5 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => handleLinkClick(undefined, 'meet-our-muse')}
                  className="font-display flex cursor-pointer items-center justify-between border-b border-[#D1AD62]/30 py-3 text-left text-[21px] text-[#E8CF93] transition-colors hover:text-[#F4EFE6]"
                >
                  The Royal Muse
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(undefined, 'bespoke-vault')}
                  className="font-display flex cursor-pointer items-center justify-between border-b border-[#F4EFE6]/10 py-2.5 text-left text-[19px] text-[#F4EFE6] transition-colors hover:text-[#E8CF93]"
                >
                  Bespoke Set Builder
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(undefined, 'shop-her-look')}
                  className="font-display flex cursor-pointer items-center justify-between border-b border-[#F4EFE6]/10 py-2.5 text-left text-[19px] text-[#F4EFE6] transition-colors hover:text-[#E8CF93]"
                >
                  Shop Her Look
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(undefined, 'royal-gallery')}
                  className="font-display flex cursor-pointer items-center justify-between border-b border-[#F4EFE6]/10 py-2.5 text-left text-[19px] text-[#F4EFE6] transition-colors hover:text-[#E8CF93]"
                >
                  Royal Fashion Gallery
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenShowroom();
                  }}
                  className="font-display flex cursor-pointer items-center justify-between border-b border-[#D1AD62]/30 py-3 text-left text-[22px] text-[#E8CF93] transition-colors hover:text-[#F4EFE6]"
                >
                  Full Showroom (All Categories)
                </button>
                {JEWELLERY_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenShowroomCategory(cat.id);
                    }}
                    className="font-display flex cursor-pointer items-center justify-between border-b border-[#F4EFE6]/8 py-2.5 text-left text-[19px] text-[#F4EFE6] transition-colors hover:text-[#E8CF93]"
                  >
                    {cat.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleLinkClick('wedding')}
                  className="font-display flex cursor-pointer items-center justify-between border-b border-[#F4EFE6]/8 py-2.5 text-left text-[19px] text-[#E8CF93] transition-colors hover:text-[#F4EFE6]"
                >
                  Wedding Collection
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(undefined, 'atelier')}
                  className="font-display flex cursor-pointer items-center justify-between border-b border-[#F4EFE6]/8 py-2.5 text-left text-[19px] text-[#F4EFE6] transition-colors hover:text-[#E8CF93]"
                >
                  Our Atelier &amp; Craft
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(undefined, 'journal')}
                  className="font-display flex cursor-pointer items-center justify-between py-2.5 text-left text-[19px] text-[#F4EFE6] transition-colors hover:text-[#E8CF93]"
                >
                  Journal &amp; FAQs
                </button>
              </div>
            </div>

            <div className="space-y-4 border-t border-[#F4EFE6]/10 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAppointment();
                }}
                className="btn-gold-shimmer w-full cursor-pointer rounded-lg px-5 py-3 text-xs font-semibold tracking-[0.08em] uppercase"
              >
                Book Private Viewing
              </button>
              <p className="text-xs leading-relaxed text-[#C5B9A5]">
                Zaveri Bazaar, Mumbai · Mon–Sat, 10:30 am – 7:30 pm IST
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
