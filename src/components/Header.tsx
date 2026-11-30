import React, { useState } from 'react';
import { CURRENCY_META } from '../data/albaData';
import { CurrencyCode, RouteId } from '../types';

interface HeaderProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  currency: CurrencyCode;
  onCycleCurrency: () => void;
  savedCount: number;
  bookingsCount: number;
  onOpenAccountDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  onNavigate,
  currency,
  onCycleCurrency,
  savedCount,
  bookingsCount,
  onOpenAccountDrawer,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: RouteId) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const navLinkClass = (route: RouteId) =>
    `text-sm font-semibold py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
      activeRoute === route
        ? 'text-primary-container border-primary-container'
        : 'text-on-surface-variant border-transparent hover:text-on-surface hover:border-outline-variant'
    }`;

  const totalBadge = savedCount + bookingsCount;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface-container-lowest/92 backdrop-blur-xl shadow-[0_1px_8px_rgba(22,78,67,0.06)]">
      <div className="h-20 max-w-[1320px] mx-auto px-6 lg:px-8 flex items-center justify-between gap-6">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary-container rounded-lg"
        >
          <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary-container shrink-0">
            <span className="material-symbols-outlined text-[22px]">sailing</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif-display text-[20px] text-primary-container tracking-tight font-semibold leading-none whitespace-nowrap">
              ALBA JOURNEYS
            </span>
            <span className="text-[11px] uppercase tracking-widest text-secondary mt-1 whitespace-nowrap font-semibold">
              Riviera Boutique Travel
            </span>
          </div>
        </button>

        {/* Desktop Nav Zone */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <button type="button" onClick={() => handleNav('home')} className={navLinkClass('home')}>
            Home
          </button>
          <button type="button" onClick={() => handleNav('vehicle')} className={navLinkClass('vehicle')}>
            Vehicle
          </button>
          <button type="button" onClick={() => handleNav('package')} className={`${navLinkClass('package')} flex items-center gap-1.5`}>
            <span>Package</span>
            <span className="text-[11px] text-tertiary-container font-semibold">· Bundles</span>
          </button>
          <button type="button" onClick={() => handleNav('contact-us')} className={navLinkClass('contact-us')}>
            Contact Us
          </button>
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="tel:+355690000000"
            className="hidden 2xl:flex items-center gap-1.5 text-on-surface-variant hover:text-primary-container transition-colors whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px] text-primary-container">support_agent</span>
            <span className="text-xs font-medium text-on-surface tabular-nums">+355 69 000 0000</span>
          </a>

          <button
            type="button"
            onClick={onCycleCurrency}
            title="Switch display currency"
            className="hidden md:flex items-center gap-1.5 bg-surface-container-low hover:bg-surface-container px-3 py-1.5 rounded-full text-on-surface-variant transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">language</span>
            <span className="text-xs uppercase font-semibold text-on-surface tabular-nums">
              {CURRENCY_META[currency].label}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('contact-us')}
            className="hidden sm:inline-flex items-center gap-1.5 bg-primary-container text-on-primary hover:bg-primary text-sm font-semibold px-5 py-2.5 rounded-full shadow-[0_2px_4px_rgba(22,78,67,0.08)] transition-all hover:scale-[1.02] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">explore</span>
            <span>Plan Your Trip</span>
          </button>

          <button
            type="button"
            onClick={onOpenAccountDrawer}
            aria-label="Saved items and bookings"
            className="relative w-10 h-10 rounded-full bg-primary hover:bg-primary-container text-on-primary flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[19px]">person</span>
            {totalBadge > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-tertiary-container text-on-tertiary text-[10px] font-bold flex items-center justify-center tabular-nums">
                {totalBadge}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-10 h-10 rounded-full bg-surface-container-low text-on-surface flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/40 px-6 py-4 shadow-lg">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                activeRoute === 'home' ? 'bg-surface-container-low text-primary-container' : 'text-on-surface'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('vehicle')}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                activeRoute === 'vehicle' ? 'bg-surface-container-low text-primary-container' : 'text-on-surface'
              }`}
            >
              Vehicle Fleet
            </button>
            <button
              type="button"
              onClick={() => handleNav('package')}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                activeRoute === 'package' ? 'bg-surface-container-low text-primary-container' : 'text-on-surface'
              }`}
            >
              Group Holiday Packages
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact-us')}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                activeRoute === 'contact-us' ? 'bg-surface-container-low text-primary-container' : 'text-on-surface'
              }`}
            >
              Contact Us &amp; Plan Your Trip
            </button>
            <div className="flex items-center justify-between pt-2 mt-2 border-t border-outline-variant/30">
              <button
                type="button"
                onClick={onCycleCurrency}
                className="flex items-center gap-1.5 bg-surface-container-low px-3 py-2 rounded-full text-xs font-semibold text-on-surface"
              >
                <span className="material-symbols-outlined text-[16px]">language</span>
                <span>{CURRENCY_META[currency].label}</span>
              </button>
              <button
                type="button"
                onClick={() => handleNav('contact-us')}
                className="inline-flex items-center gap-1.5 bg-primary-container text-on-primary text-xs font-semibold px-4 py-2 rounded-full"
              >
                <span className="material-symbols-outlined text-[16px]">explore</span>
                <span>Plan Your Trip</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
