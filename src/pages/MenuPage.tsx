import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  BRAND_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  PageId,
} from '../data/bakeryData';
import { SafeImage } from '../components/SafeImage';

interface MenuPageProps {
  onNavigate: (page: PageId) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-[#FFF9F0]">
      {/* Menu Header */}
      <section className="bg-[#F9EBD8]/70 border-b border-[#B58B68]/25 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="font-serif italic text-xl text-[#65412D]">
                {BRAND_INFO.tagline}
              </p>
              <h1
                className="font-serif font-semibold text-[#3D2518] leading-tight text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Our Bakery &amp; Café Menu
              </h1>
              <p className="text-base text-[#3D2518]/80 leading-relaxed">
                Prepared fresh daily in small batches. All prices are in Indian
                Rupees (₹), inclusive of freshly sourced ingredients and zero
                preservatives.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-80">
              <label htmlFor="menu-search" className="sr-only">
                Search menu items
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#65412D]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="menu-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search croissants, sourdough, latte..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#B58B68]/40 text-sm text-[#3D2518] placeholder:text-[#3D2518]/50 focus:border-[#65412D] min-h-[44px]"
                />
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Menu Categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[40px] ${
                selectedCategory === 'All'
                  ? 'bg-[#65412D] text-[#FFF9F0]'
                  : 'bg-[#FFF9F0] text-[#3D2518] border border-[#B58B68]/30 hover:bg-[#F9EBD8]'
              }`}
            >
              All Offerings
            </button>
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[40px] ${
                    active
                      ? 'bg-[#65412D] text-[#FFF9F0]'
                      : 'bg-[#FFF9F0] text-[#3D2518] border border-[#B58B68]/30 hover:bg-[#F9EBD8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 text-sm text-[#65412D]/80">
            <p className="tabular-nums">
              Showing {filteredItems.length}{' '}
              {filteredItems.length === 1 ? 'item' : 'items'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="font-semibold text-[#65412D] hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-[#B58B68]/30 bg-[#F9EBD8]/40 p-12 text-center space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-[#3D2518]">
                No matching treats found
              </h2>
              <p className="text-sm text-[#3D2518]/75 max-w-md mx-auto">
                Try another keyword or clear your category filter to explore all
                freshly baked offerings.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-2 px-5 py-2.5 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors cursor-pointer min-h-[42px]"
              >
                Reset Menu Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredItems.map((item) => (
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
                      <h2 className="font-serif text-xl font-semibold text-[#3D2518]">
                        {item.name}
                      </h2>
                      <p className="text-sm text-[#3D2518]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#B58B68]/20 flex items-center justify-between">
                      <span className="text-base font-semibold text-[#65412D] tabular-nums">
                        ₹{item.priceInr}
                      </span>
                      <span className="text-xs text-[#3D2518]/60">
                        Available in café
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Custom Cake Enquiry Banner (No cart/checkout) */}
          <div className="mt-14 rounded-2xl bg-[#F9EBD8] border border-[#B58B68]/30 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3D2518]">
                Planning a birthday, wedding, or dinner gathering?
              </h2>
              <p className="text-sm sm:text-base text-[#3D2518]/80">
                Our pastry chefs craft bespoke celebration cakes and dessert
                tables tailored to your flavours and guest count.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('custom-orders')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
            >
              <span>Request Custom Cake</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
