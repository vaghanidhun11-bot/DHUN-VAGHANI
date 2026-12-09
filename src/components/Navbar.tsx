import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../data/bakeryData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'custom-orders', label: 'Custom Orders' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9F0]/95 backdrop-blur-sm border-b border-[#B58B68]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Official Brand Logo */}
        <BrandLogo variant="header" onClick={() => handleNav('home')} />

        {/* Zone 2: Single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'text-[#65412D]'
                    : 'text-[#3D2518]/75 hover:text-[#65412D]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 bottom-0.5 h-[1.5px] bg-[#65412D] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + Mobile Drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('custom-orders')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-[#65412D] text-[#FFF9F0] rounded-lg hover:bg-[#523322] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Order Custom Cake
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#65412D] hover:bg-[#F9EBD8] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#B58B68]/25 bg-[#FFF9F0] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors cursor-pointer min-h-[44px] ${
                    isActive
                      ? 'bg-[#F9EBD8] text-[#65412D]'
                      : 'text-[#3D2518] hover:bg-[#F9EBD8]/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('custom-orders')}
              className="mt-3 w-full py-3 px-4 rounded-lg text-center text-sm font-semibold bg-[#65412D] text-[#FFF9F0] hover:bg-[#523322] transition-colors cursor-pointer min-h-[44px]"
            >
              Order Custom Cake
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
