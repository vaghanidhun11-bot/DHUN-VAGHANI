import React from 'react';
import { Instagram, MessageCircle, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRAND_INFO, PageId } from '../data/bakeryData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello The Whisk Room! I would like to enquire about your baked goods.'
  )}`;

  return (
    <footer className="bg-[#3D2518] text-[#FFF9F0] border-t border-[#65412D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="footer" onClick={() => onNavigate('home')} />
            <p className="font-serif italic text-xl text-[#F9EBD8]">
              {BRAND_INFO.tagline}
            </p>
            <p className="text-sm text-[#F9EBD8]/80 leading-relaxed max-w-sm">
              An artisan neighbourhood bakery and café crafting small-batch cakes,
              laminated croissants, slow-fermented sourdough, and specialty coffee
              from scratch every morning.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#B58B68]/40 text-sm text-[#FFF9F0] hover:bg-[#65412D] transition-colors min-h-[40px]"
              >
                <Instagram className="w-4 h-4 text-[#F9EBD8]" />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#65412D] border border-[#B58B68]/40 text-sm text-[#FFF9F0] hover:bg-[#7A5038] transition-colors min-h-[40px]"
              >
                <MessageCircle className="w-4 h-4 text-[#F9EBD8]" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#F9EBD8]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F9EBD8]/80">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About Us'],
                  ['menu', 'Our Menu'],
                  ['gallery', 'Gallery'],
                  ['custom-orders', 'Custom Orders'],
                  ['contact', 'Contact Us'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-[#FFF9F0] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#F9EBD8]">
              Visit &amp; Connect
            </h3>
            <ul className="space-y-3 text-sm text-[#F9EBD8]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#B58B68]" />
                <span>
                  {BRAND_INFO.addressLine1}
                  <br />
                  {BRAND_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#B58B68]" />
                <a
                  href={BRAND_INFO.phoneHref}
                  className="hover:text-[#FFF9F0] transition-colors tabular-nums"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-[#B58B68]" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-[#FFF9F0] transition-colors"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#F9EBD8]">
              Bakery Hours
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F9EBD8]/80">
              {BRAND_INFO.hours.map((entry) => (
                <li key={entry.days} className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#B58B68]" />
                  <div>
                    <p className="font-medium text-[#FFF9F0]">{entry.days}</p>
                    <p className="text-[#F9EBD8]/75 tabular-nums">{entry.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#B58B68]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F9EBD8]/70">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name} – {BRAND_INFO.subtitle}.
            All rights reserved.
          </p>
          <p className="font-serif italic text-sm text-[#F9EBD8]/90">
            {BRAND_INFO.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};
