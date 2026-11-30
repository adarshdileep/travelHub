import React from 'react';
import { RouteId } from '../types';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onOpenPolicyModal: (topic: 'privacy' | 'terms' | 'cookies') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPolicyModal }) => {
  return (
    <footer className="w-full bg-surface-container-low text-on-surface-variant mt-16 border-t border-outline-variant/30">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-14">
          {/* Col 1: Brand */}
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left cursor-pointer w-fit"
            >
              <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-[18px]">sailing</span>
              </div>
              <span className="font-serif-display text-[20px] text-primary-container font-semibold">
                ALBA JOURNEYS
              </span>
            </button>
            <p className="text-sm text-secondary leading-relaxed">
              Curating serene Mediterranean voyages, bespoke coastal villas, and private luxury charters along the unspoiled Albanian Riviera.
            </p>
            <div className="flex items-center gap-2.5 text-primary-container">
              <div className="w-8 h-8 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[18px]">shield</span>
              </div>
              <span className="text-xs font-semibold">Registered Albanian Riviera Operator</span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif-display text-[20px] text-on-surface font-medium mb-1">Services</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('vehicle')}
                  className="text-sm text-secondary hover:text-primary-container transition-colors cursor-pointer text-left"
                >
                  Vehicles &amp; Coastal Fleet
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('package')}
                  className="text-sm text-secondary hover:text-primary-container transition-colors cursor-pointer text-left"
                >
                  Group Holiday Packages &amp; Bundles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="text-sm text-secondary hover:text-primary-container transition-colors cursor-pointer text-left"
                >
                  Custom Curated Itineraries
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('vehicle')}
                  className="text-sm text-secondary hover:text-primary-container transition-colors cursor-pointer text-left"
                >
                  Private Chauffeur &amp; Transfers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('package')}
                  className="text-sm text-secondary hover:text-primary-container transition-colors cursor-pointer text-left"
                >
                  Yacht Charters &amp; Island Hops
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Concierge Lounges */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif-display text-[20px] text-on-surface font-medium mb-1">Concierge Lounges</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[20px] text-primary-container mt-0.5">location_on</span>
                <div>
                  <p className="text-sm text-on-surface font-semibold">Tirana Executive Lounge</p>
                  <p className="text-xs text-secondary">Rruga Murat Toptani, Luxury Pavilion</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[20px] text-primary-container mt-0.5">location_on</span>
                <div>
                  <p className="text-sm text-on-surface font-semibold">Sarandë Marina Lounge</p>
                  <p className="text-xs text-secondary">Port Promenade, Quay 4</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact-us')}
                className="flex items-center gap-2 mt-1 text-left cursor-pointer hover:underline"
              >
                <span className="material-symbols-outlined text-[20px] text-primary-container">chat</span>
                <span className="text-xs font-semibold text-primary-container">24/7 WhatsApp Concierge Desk</span>
              </button>
            </div>
          </div>

          {/* Col 4: Guarantees */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif-display text-[20px] text-on-surface font-medium mb-1">Guarantees</h4>
            <div className="flex flex-col gap-2.5">
              <div className="p-3 rounded-lg bg-surface-container-lowest shadow-[0_2px_4px_rgba(22,78,67,0.03)]">
                <span className="text-xs font-semibold text-primary-container flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                  All-Inclusive Transparent Luxury
                </span>
                <p className="text-xs text-secondary mt-1">
                  Zero unexpected port surcharges or hidden fuel fees.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-lowest shadow-[0_2px_4px_rgba(22,78,67,0.03)]">
                <span className="text-xs font-semibold text-primary-container flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">lock</span>
                  Secured Booking Guarantee
                </span>
                <p className="text-xs text-secondary mt-1">
                  Full escrow deposits and flexible cancellation windows.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[11px] uppercase tracking-wider text-secondary font-semibold">
            © 2025 ALBA JOURNEYS. All rights reserved.
          </span>
          <div className="flex items-center gap-5 text-secondary">
            <button
              type="button"
              onClick={() => onOpenPolicyModal('privacy')}
              className="text-xs font-semibold hover:text-on-surface transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyModal('terms')}
              className="text-xs font-semibold hover:text-on-surface transition-colors cursor-pointer"
            >
              Terms of Charter
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyModal('cookies')}
              className="text-xs font-semibold hover:text-on-surface transition-colors cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
