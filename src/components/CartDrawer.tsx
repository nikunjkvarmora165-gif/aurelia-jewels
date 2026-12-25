import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import type { Product } from '../data/catalog';
import {
  calculateCartSummary,
  formatINR,
  generateOrderId,
  validateCheckoutForm,
  type CartItem,
  type CheckoutFormInput,
} from '../utils/commerce';
import { JewelryImage } from './JewelryImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  catalog: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onClearBag: () => void;
}

const INITIAL_FORM: CheckoutFormInput = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  pincode: '',
  paymentMethod: 'upi',
};

export function CartDrawer({
  open,
  items,
  catalog,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [form, setForm] = useState<CheckoutFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    customerName: string;
    city: string;
    paymentMethod: string;
    count: number;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const summary = calculateCartSummary(items, catalog);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateCheckoutForm(form, summary.totalInclusive);
    setErrors(result.errors);
    if (!result.valid) return;

    const paymentLabels: Record<CheckoutFormInput['paymentMethod'], string> = {
      upi: 'UPI Transfer',
      card: 'Credit / Debit Card',
      bank: 'RTGS / Net Banking',
      cod: 'Cash on Delivery',
    };

    setConfirmedOrder({
      orderId: generateOrderId(),
      total: summary.totalInclusive,
      customerName: form.fullName.trim(),
      city: form.city.trim(),
      paymentMethod: paymentLabels[form.paymentMethod],
      count: summary.itemCount,
    });
    onClearBag();
    setForm(INITIAL_FORM);
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="animate-drawer relative z-10 flex h-full w-full max-w-[460px] flex-col rounded-l-2xl border-l border-[#D1AD62]/30 bg-[#0F0C09] text-[#F4EFE6] shadow-2xl shadow-black/60">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 px-6 py-5">
          <div>
            <h2 className="font-display text-[26px] leading-none font-normal">
              {step === 'bag'
                ? 'Your Shopping Bag'
                : step === 'checkout'
                  ? 'Insured Delivery Details'
                  : 'Order Confirmed'}
            </h2>
            {step === 'bag' && (
              <p className="mt-1 text-[12px] text-[#C5B9A5] tabular-nums">
                {summary.itemCount} {summary.itemCount === 1 ? 'piece' : 'pieces'} selected
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#C5B9A5] hover:bg-[#1B1712] hover:text-[#F4EFE6]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="py-10 text-center">
              <CheckCircle2
                className="mx-auto h-12 w-12 text-[#D1AD62]"
                aria-hidden="true"
              />
              <h3 className="font-display mt-5 text-[30px] leading-tight text-[#F4EFE6]">
                Thank you, {confirmedOrder.customerName}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#C5B9A5]">
                Your insured reservation has been received. Our Zaveri Bazaar
                concierge will share your BIS hallmark HUID verification details
                shortly.
              </p>

              <dl className="mt-8 space-y-2.5 rounded-xl border border-[#D1AD62]/25 bg-[#15120E] p-5 text-left text-[13px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#C5B9A5]">Order Reference</dt>
                  <dd className="font-medium text-[#E8CF93] tabular-nums">
                    {confirmedOrder.orderId}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#C5B9A5]">Pieces Reserved</dt>
                  <dd className="text-[#F4EFE6] tabular-nums">
                    {confirmedOrder.count}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#C5B9A5]">Destination</dt>
                  <dd className="text-[#F4EFE6]">{confirmedOrder.city}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#C5B9A5]">Payment Preference</dt>
                  <dd className="text-[#F4EFE6]">
                    {confirmedOrder.paymentMethod}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-[#F4EFE6]/10 pt-2.5 text-[14px] font-medium">
                  <dt className="text-[#F4EFE6]">Total Value (Incl. GST)</dt>
                  <dd className="text-[#E8CF93] tabular-nums">
                    {formatINR(confirmedOrder.total)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="btn-gold-shimmer mt-7 h-12 w-full cursor-pointer rounded-lg text-[13px] font-semibold tracking-[0.06em]"
              >
                Continue Exploring
              </button>
            </div>
          ) : summary.lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-[#F4EFE6]">
                Your bag is currently empty
              </p>
              <p className="mx-auto mt-2 max-w-xs text-[13.5px] leading-relaxed text-[#C5B9A5]">
                Explore our BIS-hallmarked gold, certified diamonds, bridal
                &amp; groom wedding pieces, and sterling silver.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 cursor-pointer rounded-lg border border-[#D1AD62]/50 px-6 py-2.5 text-[12.5px] font-medium text-[#E8CF93] transition-colors hover:bg-[#D1AD62] hover:text-[#0B0907]"
              >
                Browse Collections
              </button>
            </div>
          ) : step === 'bag' ? (
            <ul className="divide-y divide-[#F4EFE6]/10">
              {summary.lines.map((line) => (
                <li
                  key={`${line.productId}-${line.variant}`}
                  className="flex gap-4 py-5"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-[#F4EFE6]/10 bg-[#15120E]">
                    <JewelryImage
                      src={line.product.image}
                      alt={line.product.name}
                      title={line.product.name}
                      objectPosition={line.product.imageStyle?.position}
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-[19px] leading-tight text-[#F4EFE6]">
                          {line.product.name}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#C5B9A5]">
                          {line.variant} · {line.product.purity}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(line.productId, line.variant)
                        }
                        aria-label={`Remove ${line.product.name}`}
                        className="cursor-pointer p-1 text-[#C5B9A5]/70 transition-colors hover:text-[#E8CF93]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#F4EFE6]/15">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(line.productId, line.variant, -1)
                          }
                          aria-label={`Decrease quantity of ${line.product.name}`}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[#C5B9A5] hover:text-[#F4EFE6]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[28px] text-center text-[13px] font-medium tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(line.productId, line.variant, 1)
                          }
                          aria-label={`Increase quantity of ${line.product.name}`}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[#C5B9A5] hover:text-[#F4EFE6]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-[14px] font-medium text-[#F4EFE6] tabular-nums">
                        {formatINR(line.lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="co-name"
                  className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                >
                  Full Name
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="Meera Kulkarni"
                  className="h-11 w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 text-[13.5px] text-[#F4EFE6] placeholder:text-[#C5B9A5]/50 focus:border-[#D1AD62]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-[12px] text-[#F1A38B]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="co-phone"
                    className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="9820123456"
                    className="h-11 w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 text-[13.5px] text-[#F4EFE6] placeholder:text-[#C5B9A5]/50 focus:border-[#D1AD62]"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[12px] text-[#F1A38B]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="co-email"
                    className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                  >
                    Email Address
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="meera@example.com"
                    className="h-11 w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 text-[13.5px] text-[#F4EFE6] placeholder:text-[#C5B9A5]/50 focus:border-[#D1AD62]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-[12px] text-[#F1A38B]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="co-address"
                  className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                >
                  Delivery Address
                </label>
                <textarea
                  id="co-address"
                  rows={2}
                  value={form.address}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, address: e.target.value }))
                  }
                  placeholder="Apartment, street name, landmark"
                  className="w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 py-2.5 text-[13.5px] text-[#F4EFE6] placeholder:text-[#C5B9A5]/50 focus:border-[#D1AD62]"
                />
                {errors.address && (
                  <p className="mt-1 text-[12px] text-[#F1A38B]">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="co-city"
                    className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                  >
                    City
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={form.city}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, city: e.target.value }))
                    }
                    placeholder="Mumbai"
                    className="h-11 w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 text-[13.5px] text-[#F4EFE6] placeholder:text-[#C5B9A5]/50 focus:border-[#D1AD62]"
                  />
                  {errors.city && (
                    <p className="mt-1 text-[12px] text-[#F1A38B]">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="co-pincode"
                    className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                  >
                    PIN Code
                  </label>
                  <input
                    id="co-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pincode}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, pincode: e.target.value }))
                    }
                    placeholder="400002"
                    className="h-11 w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 text-[13.5px] text-[#F4EFE6] tabular-nums placeholder:text-[#C5B9A5]/50 focus:border-[#D1AD62]"
                  />
                  {errors.pincode && (
                    <p className="mt-1 text-[12px] text-[#F1A38B]">
                      {errors.pincode}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="co-payment"
                  className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                >
                  Payment Preference
                </label>
                <select
                  id="co-payment"
                  value={form.paymentMethod}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      paymentMethod: e.target
                        .value as CheckoutFormInput['paymentMethod'],
                    }))
                  }
                  className="h-11 w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 text-[13.5px] text-[#F4EFE6] focus:border-[#D1AD62]"
                >
                  <option value="upi">UPI (GPay, PhonePe, Paytm)</option>
                  <option value="card">Visa / Mastercard / RuPay</option>
                  <option value="bank">RTGS / Net Banking</option>
                  <option value="cod">Cash on Delivery (up to ₹2,00,000)</option>
                </select>
                {errors.paymentMethod && (
                  <p className="mt-1 text-[12px] text-[#F1A38B]">
                    {errors.paymentMethod}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Sticky Footer Summary */}
        {step !== 'confirmed' && summary.lines.length > 0 && (
          <div className="border-t border-[#F4EFE6]/12 bg-[#13100C] px-6 py-5">
            <dl className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-[#C5B9A5]">
                <dt>Subtotal (before GST)</dt>
                <dd className="tabular-nums text-[#F4EFE6]">
                  {formatINR(summary.subtotalExGst)}
                </dd>
              </div>
              <div className="flex justify-between text-[#C5B9A5]">
                <dt>GST (3%)</dt>
                <dd className="tabular-nums text-[#F4EFE6]">
                  {formatINR(summary.gstTotal)}
                </dd>
              </div>
              <div className="flex justify-between text-[#C5B9A5]">
                <dt>Insured Delivery</dt>
                <dd className="tabular-nums text-[#E8CF93]">₹0</dd>
              </div>
              <div className="flex justify-between border-t border-[#F4EFE6]/12 pt-2.5 text-[15px] font-medium">
                <dt className="text-[#F4EFE6]">Total Payable</dt>
                <dd className="tabular-nums text-[#E8CF93]">
                  {formatINR(summary.totalInclusive)}
                </dd>
              </div>
            </dl>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="btn-gold-shimmer mt-5 h-12 w-full cursor-pointer rounded-lg text-[13px] font-semibold tracking-[0.06em]"
              >
                Proceed to Insured Checkout
              </button>
            ) : (
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="h-12 cursor-pointer rounded-lg border border-[#F4EFE6]/20 px-4 text-[12.5px] font-medium text-[#C5B9A5] hover:text-[#F4EFE6]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="btn-gold-shimmer h-12 flex-1 cursor-pointer rounded-lg text-[13px] font-semibold tracking-[0.06em]"
                >
                  Confirm Reservation
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
