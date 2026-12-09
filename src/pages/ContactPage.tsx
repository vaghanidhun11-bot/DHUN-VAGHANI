import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { BRAND_INFO } from '../data/bakeryData';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    topic: 'General Bakery & Café Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello The Whisk Room! I have a question regarding your bakery & café.'
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: ContactFormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FFF9F0]">
      {/* Page Intro */}
      <section className="bg-[#F9EBD8]/70 border-b border-[#B58B68]/25 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-serif italic text-xl text-[#65412D]">
              {BRAND_INFO.tagline}
            </p>
            <h1
              className="font-serif font-semibold text-[#3D2518] leading-tight text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              Visit Us or Say Hello
            </h1>
            <p className="text-base text-[#3D2518]/80 leading-relaxed">
              Drop by our Bandra West café for warm pastries and coffee, message
              us on WhatsApp, or write to us for table bookings and catering
              enquiries.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="py-12 sm:py-16 border-b border-[#B58B68]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Business Details Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#F9EBD8]/60 border border-[#B58B68]/30 p-7 sm:p-8 space-y-6">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3D2518]">
                  Café Details
                </h2>

                <div className="space-y-5 text-sm text-[#3D2518]/85">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#65412D] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#3D2518]">Address</p>
                      <p>{BRAND_INFO.addressLine1}</p>
                      <p>{BRAND_INFO.addressLine2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#65412D] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#3D2518]">Phone</p>
                      <a
                        href={BRAND_INFO.phoneHref}
                        className="hover:text-[#65412D] underline-offset-4 hover:underline tabular-nums"
                      >
                        {BRAND_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#65412D] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#3D2518]">Email</p>
                      <a
                        href={`mailto:${BRAND_INFO.email}`}
                        className="hover:text-[#65412D] underline-offset-4 hover:underline"
                      >
                        {BRAND_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#65412D] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#3D2518]">Opening Hours</p>
                      <ul className="mt-1 space-y-1">
                        {BRAND_INFO.hours.map((entry) => (
                          <li key={entry.days} className="tabular-nums">
                            <span className="font-medium">{entry.days}:</span>{' '}
                            {entry.time}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Quick Social & WhatsApp Buttons */}
                <div className="pt-4 border-t border-[#B58B68]/30 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#65412D]/40 bg-[#FFF9F0] text-[#65412D] text-sm font-semibold hover:bg-[#F9EBD8] transition-colors min-h-[44px]"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>{BRAND_INFO.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Enquiry Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-2xl bg-[#F9EBD8]/70 border border-[#65412D]/30 p-8 sm:p-10 space-y-5">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-7 h-7 text-[#65412D] shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <h2 className="font-serif text-3xl font-semibold text-[#3D2518]">
                        Message Sent Successfully
                      </h2>
                      <p className="text-sm sm:text-base text-[#3D2518]/85 leading-relaxed">
                        Thank you for reaching out, {form.name}. Our café team
                        will reply to{' '}
                        <span className="font-semibold">{form.email}</span>{' '}
                        shortly.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        topic: 'General Bakery & Café Enquiry',
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors cursor-pointer min-h-[42px]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#FFF9F0] border border-[#B58B68]/30 p-7 sm:p-9">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3D2518] mb-2">
                    Send Us a Note
                  </h2>
                  <p className="text-sm text-[#3D2518]/75 mb-6">
                    Questions about daily sourdough loaves, café seating, gift
                    hampers, or private events? Write to us below.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#3D2518] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px]"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#3D2518] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-medium text-[#3D2518] mb-1.5"
                        >
                          Phone Number (Optional)
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98200 00000"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px] tabular-nums"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-sm font-medium text-[#3D2518] mb-1.5"
                        >
                          Enquiry Topic
                        </label>
                        <select
                          id="contact-topic"
                          value={form.topic}
                          onChange={(e) => setForm({ ...form, topic: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D] min-h-[44px]"
                        >
                          <option>General Bakery &amp; Café Enquiry</option>
                          <option>Corporate Gift Hampers &amp; Events</option>
                          <option>Allergens &amp; Dietary Questions</option>
                          <option>Feedback &amp; Hospitality</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#3D2518] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="How can we help brighten your day?"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/45 text-sm text-[#3D2518] focus:border-[#65412D]"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="px-7 py-3 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors cursor-pointer min-h-[44px]"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Neighbourhood Location & Google Maps Directions Card */}
      <section className="py-12 sm:py-16 bg-[#F9EBD8]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#FFF9F0] border border-[#B58B68]/30 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Architectural Street Guide Visual */}
            <div className="lg:col-span-7 bg-[#F9EBD8] p-6 sm:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#B58B68]/25">
              <div className="w-full max-w-xl">
                <svg
                  viewBox="0 0 640 360"
                  className="w-full h-auto rounded-xl border border-[#B58B68]/30 bg-[#FFF9F0]"
                  role="img"
                  aria-label="Neighbourhood street map of The Whisk Room on Chapel Road, Bandra West"
                >
                  {/* Subtle Paper Blocks */}
                  <rect width="640" height="360" fill="#FFF9F0" />
                  <rect x="30" y="30" width="160" height="110" rx="10" fill="#F9EBD8" />
                  <rect x="225" y="30" width="175" height="110" rx="10" fill="#F9EBD8" />
                  <rect x="435" y="30" width="175" height="110" rx="10" fill="#F9EBD8" />
                  <rect x="30" y="185" width="160" height="145" rx="10" fill="#F9EBD8" />
                  <rect x="225" y="185" width="175" height="145" rx="10" fill="#F9EBD8" />
                  <rect x="435" y="185" width="175" height="145" rx="10" fill="#F9EBD8" />

                  {/* Roads */}
                  <path
                    d="M0 162 H640 M207 0 V360 M417 0 V360"
                    stroke="#E5CFB2"
                    strokeWidth="22"
                  />
                  <path
                    d="M0 162 H640 M207 0 V360 M417 0 V360"
                    stroke="#FFF9F0"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />

                  {/* Street Names */}
                  <text
                    x="312"
                    y="166"
                    textAnchor="middle"
                    fill="#65412D"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    CHAPEL ROAD · RANWAR VILLAGE
                  </text>
                  <text
                    x="207"
                    y="88"
                    textAnchor="middle"
                    fill="#65412D"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    transform="rotate(-90 207 88)"
                  >
                    HILL ROAD
                  </text>
                  <text
                    x="417"
                    y="265"
                    textAnchor="middle"
                    fill="#65412D"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    transform="rotate(-90 417 265)"
                  >
                    VERONICA ROAD
                  </text>

                  {/* Landmarks */}
                  <text
                    x="110"
                    y="90"
                    textAnchor="middle"
                    fill="#B58B68"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Pali Naka (4 min walk)
                  </text>
                  <text
                    x="522"
                    y="262"
                    textAnchor="middle"
                    fill="#B58B68"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Mount Mary Steps
                  </text>

                  {/* Bakery Pin */}
                  <circle cx="312" cy="142" r="22" fill="#65412D" fillOpacity="0.14" />
                  <circle cx="312" cy="142" r="10" fill="#65412D" />
                  <circle cx="312" cy="142" r="4" fill="#FFF9F0" />
                  <rect
                    x="232"
                    y="78"
                    width="160"
                    height="46"
                    rx="8"
                    fill="#65412D"
                  />
                  <text
                    x="312"
                    y="99"
                    textAnchor="middle"
                    fill="#FFF9F0"
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                  >
                    The Whisk Room
                  </text>
                  <text
                    x="312"
                    y="115"
                    textAnchor="middle"
                    fill="#F9EBD8"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    14 Chapel Road · Bandra West
                  </text>
                </svg>
              </div>
            </div>

            {/* Directions Info */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
                  Find Us in Bandra West
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#3D2518]">
                  Tucked inside leafy Ranwar Village
                </h2>
                <p className="text-sm sm:text-base text-[#3D2518]/80 leading-relaxed">
                  Just off Hill Road on quiet, cobblestone-lined Chapel Road.
                  Look for the warm cream awning, brass lanterns, and the aroma
                  of toasted butter croissants drifting down the lane.
                </p>
                <ul className="pt-2 space-y-1.5 text-sm text-[#3D2518]/75">
                  <li>· 5 minutes from Bandra Station West &amp; Hill Road</li>
                  <li>· Street-side two-wheeler &amp; paid car parking nearby</li>
                  <li>· Pet-friendly outdoor verandah tables</li>
                </ul>
              </div>

              <a
                href={BRAND_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors self-start min-h-[44px]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
