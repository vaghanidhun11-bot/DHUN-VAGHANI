import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, IMAGES, PageId } from '../data/bakeryData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const pillars = [
    {
      num: '01',
      title: 'Small-Batch Freshness',
      text: 'We bake in staggered morning and afternoon batches so the croissant on your plate or the sourdough loaf you carry home left the oven hours—not days—earlier.',
    },
    {
      num: '02',
      title: 'Uncompromising Ingredients',
      text: 'Cultured Normandy-style butter, stone-ground Indian heritage wheat, Madagascar vanilla pods, single-origin Chikmagalur coffee, and real Belgian couverture.',
    },
    {
      num: '03',
      title: 'Thoughtful Craft & Patience',
      text: 'No artificial dough improvers or shortcuts. Our levain starters ferment for 36 hours and our viennoiserie dough rests for 72 hours for crisp, digestible crumb.',
    },
    {
      num: '04',
      title: 'Warm Café Hospitality',
      text: 'From bespoke eggless celebration cakes to remembering how you take your cortado, every detail is shaped around making guests feel right at home.',
    },
  ];

  return (
    <div className="bg-[#FFF9F0]">
      {/* Page Intro Header */}
      <section className="bg-[#F9EBD8]/70 border-b border-[#B58B68]/25 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="font-serif italic text-xl text-[#65412D]">
              {BRAND_INFO.tagline}
            </p>
            <h1
              className="font-serif font-semibold text-[#3D2518] leading-tight text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              Our Story, Craft, &amp; Love for Honest Baking.
            </h1>
            <p className="text-base sm:text-lg text-[#3D2518]/80 leading-relaxed">
              The Whisk Room began with a single copper whisk, a well-loved notebook
              of family cake recipes, and a dream to bring warm European-style
              neighbourhood baking to Bandra West.
            </p>
          </div>
        </div>
      </section>

      {/* Story Split Section */}
      <section className="py-14 sm:py-20 border-b border-[#B58B68]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#B58B68]/25 bg-[#F9EBD8]">
                <SafeImage
                  src={IMAGES.artisanBaking}
                  alt="Pastry chef shaping sourdough and dusting flour on laminated dough"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
                  Our Story &amp; Passion
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#3D2518]">
                  From home-kitchen Sunday bakes to a sunlit neighbourhood café.
                </h2>
              </div>

              <div className="space-y-4 text-base text-[#3D2518]/80 leading-relaxed">
                <p>
                  Long before our doors opened on Chapel Road, The Whisk Room was
                  a weekend ritual—friends gathering around a warm kitchen island
                  for burnt Basque cheesecake, browned-butter cookies, and fresh
                  pot coffee.
                </p>
                <p>
                  Today, our pastry kitchen wakes at 4:30 AM every morning. While
                  the street outside is still quiet, our bakers are pulling trays
                  of blistered country sourdough, folding dark chocolate batons
                  into flaky croissants, and whipping Swiss meringue buttercream
                  for custom celebrations across the city.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Baking Philosophy & Freshness */}
      <section className="py-14 sm:py-20 bg-[#F9EBD8]/45 border-b border-[#B58B68]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 order-2 lg:order-1">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
                  Our Baking Philosophy
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#3D2518]">
                  Real butter, slow fermentation, and zero shortcuts.
                </h2>
              </div>
              <p className="text-base text-[#3D2518]/80 leading-relaxed">
                Great baking cannot be rushed. We never use premixes, synthetic
                stabilisers, or margarine. Our fruit compotes are simmered in-house
                with seasonal berries, our espresso is roasted fresh in small lots,
                and every eggless recipe is formulated from scratch so it tastes
                just as rich and tender as the classic version.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors cursor-pointer min-h-[42px]"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('custom-orders')}
                  className="inline-flex items-center px-5 py-2.5 rounded-lg border border-[#65412D]/40 bg-[#FFF9F0] text-[#65412D] text-sm font-semibold hover:bg-[#F9EBD8] transition-colors cursor-pointer min-h-[42px]"
                >
                  Plan a Custom Cake
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#B58B68]/25 bg-[#F9EBD8]">
                <SafeImage
                  src={IMAGES.croissantsTray}
                  alt="Tray of freshly baked golden croissants cooling in the bakery"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-14 sm:py-20 bg-[#FFF9F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-medium tracking-widest uppercase text-[#B58B68]">
              Why Guests Return
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2518]">
              Four Promises in Every Batch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {pillars.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl bg-[#F9EBD8]/50 border border-[#B58B68]/25 p-7 sm:p-8 space-y-3"
              >
                <p className="font-serif text-lg font-semibold text-[#B58B68] tabular-nums">
                  {pillar.num}.
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#3D2518]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-[#3D2518]/80 leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
