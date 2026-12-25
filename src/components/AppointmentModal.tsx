import { useEffect, useState } from 'react';
import { CalendarCheck2, X } from 'lucide-react';
import {
  validateAppointmentForm,
  type AppointmentFormInput,
} from '../utils/commerce';

interface AppointmentModalProps {
  open: boolean;
  onClose: () => void;
}

const INITIAL_APPOINTMENT: AppointmentFormInput = {
  mode: 'video',
  fullName: '',
  phone: '',
  email: '',
  preferredDate: '',
  collectionInterest: 'Bridal Jewellery',
};

export function AppointmentModal({ open, onClose }: AppointmentModalProps) {
  const [form, setForm] = useState<AppointmentFormInput>(INITIAL_APPOINTMENT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateAppointmentForm(form);
    setErrors(result.errors);
    if (!result.valid) return;
    setConfirmed(true);
  };

  const handleClose = () => {
    setConfirmed(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Book a private viewing"
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className="animate-modal relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#D1AD62]/30 bg-[#100D0A] p-6 text-[#F4EFE6] shadow-2xl shadow-black/60 sm:p-8">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close appointment dialog"
          className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#C5B9A5] hover:bg-[#1B1712] hover:text-[#F4EFE6]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {confirmed ? (
          <div className="py-8 text-center">
            <CalendarCheck2
              className="mx-auto h-11 w-11 text-[#D1AD62]"
              aria-hidden="true"
            />
            <h2 className="font-display mt-5 text-[30px] leading-tight">
              Appointment Requested
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#C5B9A5]">
              Thank you, {form.fullName.trim()}. Our senior concierge will
              confirm your{' '}
              {form.mode === 'video'
                ? 'complimentary video styling session'
                : 'Zaveri Bazaar salon viewing'}{' '}
              for {form.preferredDate} shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_APPOINTMENT);
                handleClose();
              }}
              className="btn-gold-shimmer mt-7 h-11 px-8 text-[13px] font-semibold tracking-[0.06em]"
            >
              Return to Aurelia
            </button>
          </div>
        ) : (
          <>
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#D1AD62] uppercase">
              Personal Concierge
            </p>
            <h2 className="font-display mt-2 pr-8 text-[32px] leading-[1.1] font-normal">
              Book a Private Viewing
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#C5B9A5]">
              Experience our pieces up close in Mumbai or through a guided
              one-to-one video consultation tailored to your occasion.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-4"
            >
              <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#F4EFE6]/12 bg-[#16120E] p-1">
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, mode: 'video' }))}
                  className={`cursor-pointer rounded-lg py-2.5 text-[12.5px] font-medium transition-colors ${
                    form.mode === 'video'
                      ? 'bg-[#D1AD62] text-[#0B0907]'
                      : 'text-[#C5B9A5] hover:text-[#F4EFE6]'
                  }`}
                >
                  Video Styling
                </button>
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, mode: 'salon' }))}
                  className={`cursor-pointer rounded-lg py-2.5 text-[12.5px] font-medium transition-colors ${
                    form.mode === 'salon'
                      ? 'bg-[#D1AD62] text-[#0B0907]'
                      : 'text-[#C5B9A5] hover:text-[#F4EFE6]'
                  }`}
                >
                  Mumbai Salon
                </button>
              </div>

              <div>
                <label
                  htmlFor="appt-name"
                  className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                >
                  Full Name
                </label>
                <input
                  id="appt-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, fullName: e.target.value }))
                  }
                  placeholder="Ananya Mehta"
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
                    htmlFor="appt-phone"
                    className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="9811122233"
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
                    htmlFor="appt-email"
                    className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                  >
                    Email Address
                  </label>
                  <input
                    id="appt-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="ananya@example.com"
                    className="h-11 w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 text-[13.5px] text-[#F4EFE6] placeholder:text-[#C5B9A5]/50 focus:border-[#D1AD62]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-[12px] text-[#F1A38B]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="appt-date"
                    className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, preferredDate: e.target.value }))
                    }
                    className="h-11 w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 text-[13.5px] text-[#F4EFE6] focus:border-[#D1AD62]"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 text-[12px] text-[#F1A38B]">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-interest"
                    className="mb-1.5 block text-[12px] font-medium text-[#E8CF93]"
                  >
                    Collection Interest
                  </label>
                  <select
                    id="appt-interest"
                    value={form.collectionInterest}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        collectionInterest: e.target.value,
                      }))
                    }
                    className="h-11 w-full border border-[#F4EFE6]/18 bg-[#16120E] rounded-lg px-3.5 text-[13.5px] text-[#F4EFE6] focus:border-[#D1AD62]"
                  >
                    <option>Bride &amp; Groom Wedding Suite</option>
                    <option>Bridal Jewellery</option>
                    <option>Royal Groom Collection</option>
                    <option>22K Gold Necklaces</option>
                    <option>Diamond Engagement Rings</option>
                    <option>Bespoke Commission</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="btn-gold-shimmer mt-2 h-12 w-full cursor-pointer rounded-lg text-[13px] font-semibold tracking-[0.06em]"
              >
                Request Appointment
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
