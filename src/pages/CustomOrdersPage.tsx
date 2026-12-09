import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import {
  BRAND_INFO,
  CUSTOM_CAKE_OPTIONS,
  IMAGES,
} from '../data/bakeryData';
import { SafeImage } from '../components/SafeImage';

interface FormState {
  customerName: string;
  email: string;
  phone: string;
  flavour: string;
  size: string;
  occasion: string;
  preferredDate: string;
  fulfilmentType: 'Bakery Collection' | 'Mumbai Local Delivery';
  customisations: string[];
  instructions: string;
}

interface FormErrors {
  customerName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
}

export const CustomOrdersPage: React.FC = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  const minDateString = tomorrow.toISOString().split('T')[0];

  const [form, setForm] = useState<FormState>({
    customerName: '',
    email: '',
    phone: '',
    flavour: CUSTOM_CAKE_OPTIONS.flavours[0],
    size: CUSTOM_CAKE_OPTIONS.sizes[1],
    occasion: CUSTOM_CAKE_OPTIONS.occasions[0],
    preferredDate: '',
    fulfilmentType: 'Bakery Collection',
    customisations: ['Textured Swiss Meringue Buttercream'],
    instructions: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleCustomisation = (option: string) => {
    setForm((prev) => {
      const exists = prev.customisations.includes(option);
      return {
        ...prev,
        customisations: exists
          ? prev.customisations.filter((c) => c !== option)
          : [...prev.customisations, option],
      };
    });
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit contact number.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select your preferred date.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    const refCode = `TWR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello The Whisk Room! I'd like to discuss a custom ${form.occasion} cake (${form.flavour}, ${form.size}) for ${form.preferredDate || 'an upcoming date'}.`
  )}`;

  return (
    <div className="bg-[#FFF9F0]">
      {/* Page Intro */}
      <section className="bg-[#F9EBD8]/70 border-b border-[#B58B68]/25 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-serif italic text-xl text-[#65412D]">
                {BRAND_INFO.tagline}
              </p>
              <h1
                className="font-serif font-semibold text-[#3D2518] leading-tight text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Custom Celebration Cakes
              </h1>
              <p className="text-base text-[#3D2518]/80 leading-relaxed">
                From intimate birthday dinners to multi-tier wedding tables,
                every bespoke cake is baked to order using real butter, seasonal
                fruits, and Belgian chocolate. Share your celebration details
                below and our pastry team will reply within 24 hours.
              </p>
              <p className="text-xs sm:text-sm text-[#65412D]/85">
                48 hours notice for classic custom cakes · 2 weeks notice for
                multi-tier wedding cakes
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#B58B68]/25 bg-[#F9EBD8]">
                <SafeImage
                  src={IMAGES.customTierCake}
                  alt="Two-tier ivory Swiss meringue buttercream cake with fresh figs and roses"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#B58B68]/25 bg-[#F9EBD8]">
                <SafeImage
                  src={IMAGES.chocolateDripCake}
                  alt="Belgian chocolate drip cake and blueberry chocolate cupcakes"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cake Types & Customisation Overview */}
      <section className="py-12 sm:py-16 border-b border-[#B58B68]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 space-y-2">
            <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
              Bespoke Patisserie
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#3D2518]">
              Cake Styles We Craft
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {CUSTOM_CAKE_OPTIONS.cakeTypes.map((type) => (
              <div
                key={type.title}
                className="rounded-2xl bg-[#F9EBD8]/45 border border-[#B58B68]/25 p-6 sm:p-7 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-semibold text-[#3D2518]">
                    {type.title}
                  </h3>
                  <p className="text-sm text-[#3D2518]/80 leading-relaxed">
                    {type.description}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#65412D] pt-3 border-t border-[#B58B68]/20">
                  {type.serves}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submittedRef ? (
            <div className="rounded-2xl bg-[#F9EBD8]/70 border border-[#65412D]/30 p-8 sm:p-10 space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-8 h-8 text-[#65412D] shrink-0 mt-1" />
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#65412D] tabular-nums">
                    Enquiry Received · Reference {submittedRef}
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-[#3D2518]">
                    Thank you, {form.customerName}!
                  </h2>
                  <p className="text-sm sm:text-base text-[#3D2518]/85 leading-relaxed">
                    We have received your custom cake enquiry for{' '}
                    <span className="font-semibold">{form.preferredDate}</span>.
                    Our head pastry chef will review your flavour and design
                    notes and get back to you via email ({form.email}) or phone
                    within 24 hours with a bespoke quote.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#FFF9F0] border border-[#B58B68]/25 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-xs text-[#65412D]/75 block">Occasion</span>
                  <span className="font-medium text-[#3D2518]">{form.occasion}</span>
                </div>
                <div>
                  <span className="text-xs text-[#65412D]/75 block">Cake Flavour</span>
                  <span className="font-medium text-[#3D2518]">{form.flavour}</span>
                </div>
                <div>
                  <span className="text-xs text-[#65412D]/75 block">Estimated Size</span>
                  <span className="font-medium text-[#3D2518]">{form.size}</span>
                </div>
                <div>
                  <span className="text-xs text-[#65412D]/75 block">Handover</span>
                  <span className="font-medium text-[#3D2518]">
                    {form.fulfilmentType}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setForm((prev) => ({
                      ...prev,
                      customerName: '',
                      email: '',
                      phone: '',
                      preferredDate: '',
                      instructions: '',
                    }));
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors cursor-pointer min-h-[42px]"
                >
                  Submit Another Enquiry
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#65412D]/40 bg-[#FFF9F0] text-sm font-semibold text-[#65412D] hover:bg-[#F9EBD8] transition-colors min-h-[42px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Share Inspiration Photos on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#FFF9F0] border border-[#B58B68]/30 p-6 sm:p-10">
              <div className="mb-8 space-y-2">
                <h2 className="font-serif text-3xl font-semibold text-[#3D2518]">
                  Custom Cake Enquiry Form
                </h2>
                <p className="text-sm text-[#3D2518]/75">
                  This is a personalised enquiry request—no online payment is
                  taken here. Once we confirm availability and design details, we
                  will share a formal estimate.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="cake-customer-name"
                      className="block text-sm font-medium text-[#3D2518] mb-1.5"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="cake-customer-name"
                      type="text"
                      value={form.customerName}
                      onChange={(e) => {
                        setForm({ ...form, customerName: e.target.value });
                        if (errors.customerName) {
                          setErrors({ ...errors, customerName: undefined });
                        }
                      }}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px]"
                    />
                    {errors.customerName && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.customerName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cake-email"
                      className="block text-sm font-medium text-[#3D2518] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="cake-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) {
                          setErrors({ ...errors, email: undefined });
                        }
                      }}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="cake-phone"
                      className="block text-sm font-medium text-[#3D2518] mb-1.5"
                    >
                      Contact Number *
                    </label>
                    <input
                      id="cake-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) {
                          setErrors({ ...errors, phone: undefined });
                        }
                      }}
                      placeholder="+91 98200 00000"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px] tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cake-date"
                      className="block text-sm font-medium text-[#3D2518] mb-1.5"
                    >
                      Preferred Delivery or Collection Date *
                    </label>
                    <input
                      id="cake-date"
                      type="date"
                      min={minDateString}
                      value={form.preferredDate}
                      onChange={(e) => {
                        setForm({ ...form, preferredDate: e.target.value });
                        if (errors.preferredDate) {
                          setErrors({ ...errors, preferredDate: undefined });
                        }
                      }}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px] tabular-nums"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label
                      htmlFor="cake-flavour"
                      className="block text-sm font-medium text-[#3D2518] mb-1.5"
                    >
                      Cake Flavour
                    </label>
                    <select
                      id="cake-flavour"
                      value={form.flavour}
                      onChange={(e) =>
                        setForm({ ...form, flavour: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px]"
                    >
                      {CUSTOM_CAKE_OPTIONS.flavours.map((flavour) => (
                        <option key={flavour} value={flavour}>
                          {flavour}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cake-size"
                      className="block text-sm font-medium text-[#3D2518] mb-1.5"
                    >
                      Cake Size
                    </label>
                    <select
                      id="cake-size"
                      value={form.size}
                      onChange={(e) => setForm({ ...form, size: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px]"
                    >
                      {CUSTOM_CAKE_OPTIONS.sizes.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cake-occasion"
                      className="block text-sm font-medium text-[#3D2518] mb-1.5"
                    >
                      Occasion
                    </label>
                    <select
                      id="cake-occasion"
                      value={form.occasion}
                      onChange={(e) =>
                        setForm({ ...form, occasion: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px]"
                    >
                      {CUSTOM_CAKE_OPTIONS.occasions.map((occasion) => (
                        <option key={occasion} value={occasion}>
                          {occasion}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Delivery vs Collection */}
                <div>
                  <span className="block text-sm font-medium text-[#3D2518] mb-2">
                    Collection or Delivery Preference
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {(
                      ['Bakery Collection', 'Mumbai Local Delivery'] as const
                    ).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() =>
                          setForm({ ...form, fulfilmentType: mode })
                        }
                        className={`px-4 py-2 rounded-lg text-sm font-medium border cursor-pointer transition-colors min-h-[42px] ${
                          form.fulfilmentType === mode
                            ? 'bg-[#65412D] text-[#FFF9F0] border-[#65412D]'
                            : 'bg-[#FFF9F0] text-[#3D2518] border-[#B58B68]/40 hover:bg-[#F9EBD8]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Customisation Options */}
                <div>
                  <span className="block text-sm font-medium text-[#3D2518] mb-2">
                    Customisation Options (Select all you would like)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CUSTOM_CAKE_OPTIONS.customisations.map((option) => {
                      const checked = form.customisations.includes(option);
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors min-h-[44px] ${
                            checked
                              ? 'bg-[#F9EBD8] border-[#65412D]/60 text-[#3D2518] font-medium'
                              : 'bg-[#FFF9F0] border-[#B58B68]/30 text-[#3D2518]/85 hover:bg-[#F9EBD8]/50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCustomisation(option)}
                            className="w-4 h-4 accent-[#65412D]"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Instructions */}
                <div>
                  <label
                    htmlFor="cake-instructions"
                    className="block text-sm font-medium text-[#3D2518] mb-1.5"
                  >
                    Additional Instructions &amp; Design Notes
                  </label>
                  <textarea
                    id="cake-instructions"
                    rows={4}
                    value={form.instructions}
                    onChange={(e) =>
                      setForm({ ...form, instructions: e.target.value })
                    }
                    placeholder="Share colour palette, cake topper message, allergies, or theme inspiration..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors cursor-pointer min-h-[44px]"
                  >
                    Submit Enquiry
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#65412D] hover:underline underline-offset-4"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Prefer WhatsApp? Message our cake desk</span>
                  </a>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
