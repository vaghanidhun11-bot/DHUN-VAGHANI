import React, { useEffect, useState } from 'react';
import { X, Instagram } from 'lucide-react';
import {
  BRAND_INFO,
  GALLERY_ITEMS,
  GalleryItem,
  PageId,
} from '../data/bakeryData';
import { SafeImage } from '../components/SafeImage';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

const GALLERY_CATEGORIES = [
  'All Moments',
  'Freshly Baked Cakes',
  'Croissants & Pastries',
  'Cookies & Brownies',
  'Coffee & Beverages',
  'Bakery Interiors',
  'Behind-the-Scenes',
] as const;

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All Moments');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'All Moments'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="bg-[#FFF9F0]">
      {/* Header */}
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
                Inside The Whisk Room
              </h1>
              <p className="text-base text-[#3D2518]/80 leading-relaxed">
                Glimpses from our morning ovens, custom cake table, coffee bar,
                and quiet corners along Chapel Road.
              </p>
            </div>

            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#65412D]/35 bg-[#FFF9F0] text-sm font-semibold text-[#65412D] hover:bg-[#F9EBD8] transition-colors self-start lg:self-auto min-h-[42px]"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow {BRAND_INFO.instagramHandle}</span>
            </a>
          </div>

          {/* Filter Tabs */}
          <div
            className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Gallery Categories"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[40px] ${
                    isActive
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

      {/* Gallery Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedPhoto(item)}
                className={`group text-left bg-[#FFF9F0] rounded-2xl border border-[#B58B68]/25 overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 flex flex-col ${
                  item.aspect === 'wide' && activeCategory === 'All Moments'
                    ? 'sm:col-span-2 lg:col-span-2'
                    : ''
                }`}
              >
                <div
                  className={`w-full overflow-hidden bg-[#F9EBD8] ${
                    item.aspect === 'wide' && activeCategory === 'All Moments'
                      ? 'aspect-[16/9] sm:aspect-[2/1]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-1.5">
                  <p className="text-xs text-[#65412D]/75">{item.category}</p>
                  <h2 className="font-serif text-xl font-semibold text-[#3D2518]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#3D2518]/75 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-14 text-center space-y-4">
            <p className="font-serif italic text-xl text-[#65412D]">
              Looking for a custom cake inspired by what you see?
            </p>
            <button
              type="button"
              onClick={() => onNavigate('custom-orders')}
              className="px-6 py-3 rounded-lg bg-[#65412D] text-[#FFF9F0] text-sm font-semibold hover:bg-[#523322] transition-colors cursor-pointer min-h-[44px]"
            >
              Enquire About Custom Cakes
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#3D2518]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-[#FFF9F0] rounded-2xl max-w-3xl w-full overflow-hidden border border-[#B58B68]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#F9EBD8] max-h-[65vh] overflow-hidden">
              <SafeImage
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="w-full h-full max-h-[65vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#FFF9F0]/95 text-[#3D2518] flex items-center justify-center hover:bg-[#F9EBD8] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-1.5">
              <p className="text-xs text-[#65412D]/75">{selectedPhoto.category}</p>
              <h3 className="font-serif text-2xl font-semibold text-[#3D2518]">
                {selectedPhoto.title}
              </h3>
              <p className="text-sm text-[#3D2518]/80">{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
