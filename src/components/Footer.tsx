import { useState } from 'react';
import {
  POLICIES,
  type CategoryId,
  type PolicyDocument,
} from '../data/catalog';
import { validateEmail } from '../utils/commerce';

import {
  JEWELLERY_CATEGORIES,
  type JewelleryCategoryId,
  type MainCollectionId,
} from '../data/showroomData';

interface FooterProps {
  onNavigateCategory: (category: CategoryId) => void;
  onOpenShowroomCategory: (categoryId: JewelleryCategoryId) => void;
  onOpenShowroomCollection: (collectionId: MainCollectionId) => void;
  onOpenPolicy: (policy: PolicyDocument) => void;
  onOpenAppointment: () => void;
}

export function Footer({
  onNavigateCategory,
  onOpenShowroomCategory,
  onOpenShowroomCollection,
  onOpenPolicy,
  onOpenAppointment,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  const jumpToCategory = (category: CategoryId) => {
    onNavigateCategory(category);
  };

  return (
    <footer className="border-t border-[#D1AD62]/20 bg-[#080705] text-[#F4EFE6]">
      {/* Aurelia Circle Newsletter Strip */}
      <div className="border-b border-[#F4EFE6]/10">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#D1AD62] uppercase">
              Private Dispatch
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.85rem,3vw,2.5rem)] leading-tight font-normal">
              Join the Aurelia Circle
            </h2>
            <p className="mt-1.5 max-w-md text-[14px] text-[#C5B9A5]">
              Seasonal bridal previews, BIS gold-rate notes, and gemology essays.
              One quiet email each fortnight.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            noValidate
            className="w-full max-w-md"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Your email address"
                className="h-12 flex-1 rounded-lg border border-[#F4EFE6]/20 bg-[#13100C] px-4 text-[13.5px] text-[#F4EFE6] placeholder:text-[#C5B9A5]/60 focus:border-[#D1AD62]"
              />
              <button
                type="submit"
                className="btn-gold-shimmer h-12 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-7 text-[13px] font-semibold tracking-[0.06em]"
              >
                Subscribe
              </button>
            </div>
            {status === 'error' && (
              <p className="mt-2 text-[12.5px] text-[#F1A38B]">
                Please enter a valid email address.
              </p>
            )}
            {status === 'success' && (
              <p className="mt-2 text-[12.5px] text-[#E8CF93]">
                Welcome to the Aurelia Circle. Your next dispatch will arrive shortly.
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <p className="font-display text-[26px] tracking-[0.16em] text-[#F4EFE6] uppercase">
            Aurelia Jewels
          </p>
          <p className="mt-4 max-w-sm text-[13.5px] leading-[1.72] text-[#C5B9A5]">
            A complete Indian jewellery online showroom showcasing Gold, Silver,
            Diamond, Platinum, Bridal, Groom, Kids &amp; Daily Wear collections.
            Product specs and pricing shown are illustrative demo data.
          </p>
        </div>

        <nav aria-label="Footer collections" className="lg:col-span-2">
          <h3 className="text-[12px] font-medium tracking-[0.16em] text-[#D1AD62] uppercase">
            Categories
          </h3>
          <ul className="mt-4 space-y-2 text-[13px] text-[#C5B9A5]">
            {JEWELLERY_CATEGORIES.slice(0, 7).map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => onOpenShowroomCategory(cat.id)}
                  className="cursor-pointer transition-colors hover:text-[#F4EFE6]"
                >
                  {cat.label}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => onOpenShowroomCollection('silver-jewellery')}
                className="cursor-pointer text-[#E8CF93] transition-colors hover:text-[#F4EFE6]"
              >
                Silver Collection
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenShowroomCollection('platinum-jewellery')}
                className="cursor-pointer transition-colors hover:text-[#F4EFE6]"
              >
                Platinum Collection
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToCategory('wedding')}
                className="cursor-pointer transition-colors hover:text-[#F4EFE6]"
              >
                Wedding Suite
              </button>
            </li>
          </ul>
        </nav>

        <nav aria-label="House policies" className="lg:col-span-3">
          <h3 className="text-[12px] font-medium tracking-[0.16em] text-[#D1AD62] uppercase">
            Client Care &amp; Policies
          </h3>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#C5B9A5]">
            <li>
              <button
                type="button"
                onClick={onOpenAppointment}
                className="cursor-pointer transition-colors hover:text-[#F4EFE6]"
              >
                Book Private Viewing
              </button>
            </li>
            {Object.values(POLICIES).map((policy) => (
              <li key={policy.id}>
                <button
                  type="button"
                  onClick={() => onOpenPolicy(policy)}
                  className="cursor-pointer transition-colors hover:text-[#F4EFE6]"
                >
                  {policy.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="text-[12px] font-medium tracking-[0.16em] text-[#D1AD62] uppercase">
            Showroom Contact (Placeholder)
          </h3>
          <address className="mt-4 space-y-2 text-[13.5px] leading-relaxed not-italic text-[#C5B9A5]">
            <p>[Showroom Address Placeholder]</p>
            <p>Mumbai, India · Demo Storefront</p>
            <p className="pt-1">[Opening Hours Placeholder]</p>
            <p className="pt-1 text-[#E8CF93]">
              demo@aureliajewels.example
            </p>
            <p className="tabular-nums">
              +91 00000 00000 (Placeholder)
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-[#F4EFE6]/10">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-4 px-5 py-6 text-[12px] text-[#C5B9A5]/80 sm:flex-row sm:px-8 lg:px-12">
          <p>© 2026 Aurelia Jewels. Handcrafted in India.</p>
          <p>UPI · Visa · Mastercard · RuPay · Net Banking</p>
        </div>
      </div>
    </footer>
  );
}
