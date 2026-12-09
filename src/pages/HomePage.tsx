import React from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
import {
  BRAND_INFO,
  GALLERY_ITEMS,
  IMAGES,
  MENU_ITEMS,
  PageId,
  TESTIMONIALS,
} from '../data/bakeryData';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const featuredItems = MENU_ITEMS.filter((item) => item.isBestseller).slice(0, 6);
  const instagramPreview = GALLERY_ITEMS.slice(0, 6);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative bg-[#F9EBD8]/70 border-b border-[#B58B68]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <p className="font-serif italic text-xl sm:text-2xl text-[#65412D]">
                {BRAND_INFO.tagline}
              </p>

              <h1
                className="font-serif font-semibold text-[#3D2518] tracking-tight leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4rem)' }}
              >
                A Little Taste of Happiness.
              </h1>

              <p className="text-base sm:text-lg text-[#3D2518]/85 leading-relaxed max-w-lg">
                Freshly baked delights, handcrafted with love and served with joy.
                Step inside for warm laminated croissants, small-batch celebration
                cakes, and single-estate coffee in the heart of Bandra.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors duration-150 cursor-pointer min-h-[44px]"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[#65412D]/40 bg-[#FFF9F0] text-[#65412D] text-sm font-semibold hover:bg-[#F9EBD8] transition-colors duration-150 cursor-pointer min-h-[44px]"
                >
                  Discover Our Story
                </button>
              </div>

              <div className="pt-4 border-t border-[#B58B68]/30 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#65412D]/85">
                <span>Bandra West, Mumbai</span>
                <span aria-hidden="true">·</span>
                <span>Fresh Bakes at 8:00 AM Daily</span>
                <span aria-hidden="true">·</span>
                <span>100% Real Cultured Butter</span>
              </div>
            </div>

            {/* Hero Focal Photograph */}
            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] rounded-2xl overflow-hidden border border-[#B58B68]/30 bg-[#F9EBD8]">
                <SafeImage
                  src={IMAGES.heroCafe}
                  alt="Freshly baked butter croissants, berry cake slice, and ceramic latte on a sunlit oak café table at The Whisk Room"
                  loading="eager"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Introduction to The Whisk Room */}
      <section className="py-14 sm:py-20 bg-[#FFF9F0] border-b border-[#B58B68]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#B58B68]/25 bg-[#F9EBD8]">
                <SafeImage
                  src={IMAGES.artisanBaking}
                  alt="Artisan baker dusting flour over laminated pastry dough at The Whisk Room"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 lg:pl-6">
              <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
                Welcome to The Whisk Room
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2518] leading-tight text-balance">
                Slow mornings, honest ingredients, and ovens warmed before sunrise.
              </h2>
              <p className="text-base text-[#3D2518]/80 leading-relaxed">
                Born from a love of European patisserie craft and cosy Indian
                neighbourhood hospitality, The Whisk Room is a quiet corner where
                every loaf is naturally leavened, every croissant is laminated over
                three days, and every celebration cake is whisked to order.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#B58B68]/25">
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#65412D] tabular-nums">
                    72 hrs
                  </p>
                  <p className="text-sm text-[#3D2518]/75 mt-1">
                    Cold-fermented viennoiserie lamination
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#65412D] tabular-nums">
                    100%
                  </p>
                  <p className="text-sm text-[#3D2518]/75 mt-1">
                    Pure dairy butter &amp; Belgian couverture
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#65412D]">
                    Eggless Friendly
                  </p>
                  <p className="text-sm text-[#3D2518]/75 mt-1">
                    Signature egg-free cakes &amp; cookies daily
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bestselling Bakery Products */}
      <section className="py-14 sm:py-20 bg-[#F9EBD8]/45 border-b border-[#B58B68]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
                House Bestsellers
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2518]">
                Baked Fresh Every Morning
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#65412D] hover:text-[#3D2518] underline underline-offset-4 cursor-pointer self-start sm:self-auto"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredItems.map((item) => (
              <article
                key={item.id}
                className="group bg-[#FFF9F0] rounded-2xl border border-[#B58B68]/25 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F9EBD8]">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#65412D]/75">
                      <span>{item.category}</span>
                      {item.note && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.note}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#3D2518]">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#3D2518]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#B58B68]/20 flex items-center justify-between">
                    <span className="text-base font-semibold text-[#65412D] tabular-nums">
                      ₹{item.priceInr}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('menu')}
                      className="text-xs font-semibold text-[#65412D] hover:underline underline-offset-4 cursor-pointer"
                    >
                      Explore in Menu
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Café Atmosphere Section */}
      <section className="py-14 sm:py-20 bg-[#FFF9F0] border-b border-[#B58B68]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#B58B68]/25 bg-[#F9EBD8]">
                <SafeImage
                  src={IMAGES.bakeryInterior}
                  alt="Warm sunlit interior of The Whisk Room bakery and café with wooden tables and glass pastry cases"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F9EBD8]/60 rounded-2xl border border-[#B58B68]/25 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
                  The Café Space
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2518] leading-tight">
                  A cosy table waiting by the morning window.
                </h2>
                <p className="text-sm sm:text-base text-[#3D2518]/80 leading-relaxed">
                  Pull up an oak chair beside our open pastry counter. Whether
                  you are lingering over a single-estate flat white, sharing a
                  grilled focaccia panini, or planning a bespoke birthday cake
                  with our pastry chefs, our space is designed for unhurried
                  warmth.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#B58B68]/30">
                <div className="text-sm text-[#3D2518]/85 space-y-1">
                  <p className="font-semibold text-[#65412D]">
                    {BRAND_INFO.addressLine1}
                  </p>
                  <p>{BRAND_INFO.addressLine2}</p>
                  <p className="text-xs text-[#65412D]/80 pt-1 tabular-nums">
                    Tue – Fri: 8:00 AM – 9:30 PM · Sat – Sun: 7:30 AM – 10:30 PM
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-orders')}
                    className="px-5 py-2.5 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors cursor-pointer min-h-[42px]"
                  >
                    Enquire for Custom Cake
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="px-5 py-2.5 rounded-lg border border-[#65412D]/40 bg-[#FFF9F0] text-[#65412D] text-sm font-semibold hover:bg-[#F9EBD8] transition-colors cursor-pointer min-h-[42px]"
                  >
                    Visit &amp; Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonials */}
      <section className="py-14 sm:py-20 bg-[#F9EBD8]/45 border-b border-[#B58B68]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
              Kind Words
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2518]">
              Shared Around Our Tables
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#FFF9F0] rounded-2xl border border-[#B58B68]/25 p-7 flex flex-col justify-between space-y-6"
              >
                <p className="text-sm sm:text-base text-[#3D2518]/85 leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="pt-4 border-t border-[#B58B68]/20 space-y-1">
                  <p className="font-serif text-lg font-semibold text-[#65412D]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#3D2518]/70">
                    {item.role} · {item.orderedItem}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Instagram-Inspired Photo Gallery */}
      <section className="py-14 sm:py-20 bg-[#FFF9F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
                From Our Kitchen Journal
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2518]">
                Follow {BRAND_INFO.instagramHandle}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="text-sm font-semibold text-[#65412D] hover:underline underline-offset-4 cursor-pointer"
              >
                Open Full Gallery
              </button>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#65412D]/35 text-sm font-semibold text-[#65412D] hover:bg-[#F9EBD8] transition-colors min-h-[40px]"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPreview.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onNavigate('gallery')}
                className="group relative aspect-square rounded-xl overflow-hidden border border-[#B58B68]/25 bg-[#F9EBD8] cursor-pointer text-left"
              >
                <SafeImage
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D2518]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3">
                  <span className="text-xs font-medium text-[#FFF9F0] line-clamp-2">
                    {photo.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
