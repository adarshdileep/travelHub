import React, { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { formatPrice } from '../data/albaData';
import { CurrencyCode, RouteId, TravelPackage } from '../types';

interface PackagesPageProps {
  currency: CurrencyCode;
  packages: TravelPackage[];
  initialRegion?: string;
  wishlistPackageIds: string[];
  onToggleWishlist: (pkgId: string) => void;
  onViewPackage: (pkg: TravelPackage) => void;
  onReservePackage: (pkg: TravelPackage) => void;
  onNavigate: (route: RouteId) => void;
  onOpenVideoConsult: () => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({
  currency,
  packages,
  initialRegion = 'all',
  wishlistPackageIds,
  onToggleWishlist,
  onViewPackage,
  onReservePackage,
  onNavigate,
  onOpenVideoConsult,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'group' | 'bundle' | 'cruise'>('all');
  const [regionFilter, setRegionFilter] = useState<string>(initialRegion);
  const [monthFilter, setMonthFilter] = useState<string>('jun-oct');
  const [durationFilter, setDurationFilter] = useState<string>('any');
  const [vacancyFilter, setVacancyFilter] = useState<string>('all');

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      if (activeTab !== 'all' && pkg.category !== activeTab) return false;
      if (regionFilter !== 'all' && pkg.region !== regionFilter) return false;
      if (monthFilter !== 'jun-oct' && pkg.travelMonth !== monthFilter) return false;
      if (durationFilter === 'weekend' && pkg.durationDays > 4) return false;
      if (durationFilter === 'week' && (pkg.durationDays < 5 || pkg.durationDays > 7)) return false;
      if (durationFilter === 'expedition' && pkg.durationDays < 8) return false;

      const seatsLeft = pkg.maxGuests - pkg.bookedSeats;
      if (vacancyFilter === 'urgent' && seatsLeft > 4) return false;
      if (vacancyFilter === 'open' && seatsLeft < 5) return false;
      return true;
    });
  }, [packages, activeTab, regionFilter, monthFilter, durationFilter, vacancyFilter]);

  const resetFilters = () => {
    setActiveTab('all');
    setRegionFilter('all');
    setMonthFilter('jun-oct');
    setDurationFilter('any');
    setVacancyFilter('all');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Breadcrumb */}
      <div className="w-full bg-surface-container-low/70 py-2.5 border-b border-outline-variant/25">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 flex items-center justify-between">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-on-surface-variant text-xs font-medium">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-primary-container transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">home</span>
              <span>Home</span>
            </button>
            <span className="text-outline-variant font-light">/</span>
            <span className="text-on-surface-variant">Package</span>
            <span className="text-outline-variant font-light">/</span>
            <span className="text-primary-container font-semibold tracking-wide">Group Holiday Packages</span>
          </nav>
          <div className="hidden sm:flex items-center gap-1.5 text-primary-container text-[11px] font-semibold tracking-wider uppercase">
            <span className="material-symbols-outlined text-[15px]">event_available</span>
            <span>Season 2025 Departures Open</span>
          </div>
        </div>
      </div>

      {/* Editorial Hero Section */}
      <section className="w-full relative overflow-hidden bg-surface py-10 lg:py-12">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-primary-fixed/30 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute left-1/4 -top-20 w-[420px] h-[420px] bg-tertiary-fixed/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-on-tertiary-container text-[11px] uppercase tracking-widest font-bold">
                <span className="material-symbols-outlined text-[16px]">groups_3</span>
                <span>Curated Small-Group Voyages</span>
              </div>
              <h1 className="font-serif-display text-[36px] sm:text-[42px] text-primary font-medium tracking-tight leading-tight [text-wrap:balance]">
                Holiday Packages &amp; Group Departures
              </h1>
              <p className="text-base sm:text-lg text-secondary max-w-2xl leading-relaxed mt-1">
                Curated boutique accommodation bundled with premium rental vehicles, private coastal charters, and confirmed small-group adventures along the sunlit Ionian shoreline.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_16px_rgba(22,78,67,0.05)] flex items-center justify-between w-full sm:w-auto sm:gap-6">
                <div className="flex flex-col">
                  <span className="font-serif-display text-[24px] text-primary-container leading-none font-semibold tabular-nums">
                    10-14
                  </span>
                  <span className="text-[11px] text-secondary uppercase tracking-wider mt-1 font-semibold">
                    Guests / Group
                  </span>
                </div>
                <div className="w-px h-10 bg-surface-container-highest" />
                <div className="flex flex-col">
                  <span className="font-serif-display text-[24px] text-primary-container leading-none font-semibold tabular-nums">
                    25%
                  </span>
                  <span className="text-[11px] text-secondary uppercase tracking-wider mt-1 font-semibold">
                    Bundle Savings
                  </span>
                </div>
                <div className="w-px h-10 bg-surface-container-highest" />
                <div className="flex flex-col">
                  <span className="font-serif-display text-[24px] text-tertiary-container leading-none font-semibold tabular-nums">
                    100%
                  </span>
                  <span className="text-[11px] text-secondary uppercase tracking-wider mt-1 font-semibold">
                    Escrowed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concierge Quick Action Banner */}
      <section className="w-full bg-surface py-2">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary-container via-[#1b584d] to-primary p-6 text-on-primary shadow-[0_8px_24px_rgba(22,78,67,0.12)]">
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-surface-tint/20 blur-2xl pointer-events-none" />
            <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-lowest/15 backdrop-blur-md flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[26px] text-primary-fixed">room_service</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif-display text-[20px] font-semibold tracking-tight">
                      Need Bespoke Dates or a Private Group of 6+?
                    </span>
                    <span className="text-[11px] text-primary-fixed font-bold uppercase tracking-wider">
                      · Fast-Track Desk
                    </span>
                  </div>
                  <p className="text-sm text-primary-fixed/85 mt-1 max-w-3xl">
                    Our Mediterranean travel curators assemble custom private fleets, cliffside villa buyouts, and personalized gastronomy guides in under 3 hours.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="inline-flex items-center gap-2 bg-surface-container-lowest text-primary-container hover:bg-surface text-sm font-semibold px-6 py-3 rounded-full shadow-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]">tune</span>
                  <span>Open Custom Trip Planner</span>
                </button>
                <a
                  href="https://wa.me/355690000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-surface-container-lowest/15 hover:bg-surface-container-lowest/25 text-on-primary text-sm font-semibold px-6 py-3 rounded-full backdrop-blur-sm transition-all whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>WhatsApp 24/7 Concierge</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Navigation Category Tabs */}
      <section className="w-full bg-surface pt-8 pb-2">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {(
              [
                { id: 'all', label: `All Packages (${packages.length})` },
                { id: 'group', label: 'Group Holiday Packages' },
                { id: 'bundle', label: 'Private Stay + Vehicle Bundles' },
                { id: 'cruise', label: 'Coastal & Island Cruises' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'text-secondary hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Search Console */}
      <section className="w-full bg-surface py-3">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(22,78,67,0.04)] flex flex-col lg:flex-row items-stretch gap-3">
            <div className="flex-1 bg-surface-container-low/70 rounded-lg p-3 flex flex-col justify-center hover:bg-surface-container-low transition-colors">
              <label className="text-[11px] uppercase tracking-widest text-secondary font-semibold">
                Destination Region
              </label>
              <div className="flex items-center gap-2 mt-1">
                <span className="material-symbols-outlined text-[18px] text-primary-container">near_me</span>
                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none cursor-pointer"
                >
                  <option value="all">All Riviera &amp; Highlands</option>
                  <option value="riviera">Albanian Riviera</option>
                  <option value="alps">Accursed Alps (North)</option>
                  <option value="unesco">Berat &amp; UNESCO Circuit</option>
                  <option value="sarande">Sarandë &amp; Ksamil Islands</option>
                </select>
              </div>
            </div>

            <div className="flex-1 bg-surface-container-low/70 rounded-lg p-3 flex flex-col justify-center hover:bg-surface-container-low transition-colors">
              <label className="text-[11px] uppercase tracking-widest text-secondary font-semibold">
                Travel Window
              </label>
              <div className="flex items-center gap-2 mt-1">
                <span className="material-symbols-outlined text-[18px] text-primary-container">calendar_month</span>
                <select
                  value={monthFilter}
                  onChange={(e) => setMonthFilter(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none cursor-pointer"
                >
                  <option value="jun-oct">June – October 2025</option>
                  <option value="jun">June 2025</option>
                  <option value="jul">July 2025 (Peak Shore)</option>
                  <option value="aug">August 2025</option>
                  <option value="sep">September 2025 (Harvest)</option>
                </select>
              </div>
            </div>

            <div className="flex-1 bg-surface-container-low/70 rounded-lg p-3 flex flex-col justify-center hover:bg-surface-container-low transition-colors">
              <label className="text-[11px] uppercase tracking-widest text-secondary font-semibold">
                Trip Duration
              </label>
              <div className="flex items-center gap-2 mt-1">
                <span className="material-symbols-outlined text-[18px] text-primary-container">schedule</span>
                <select
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none cursor-pointer"
                >
                  <option value="any">Any Length</option>
                  <option value="weekend">3 – 4 Days (Long Weekend)</option>
                  <option value="week">5 – 7 Days (Standard)</option>
                  <option value="expedition">8+ Days (Grand Odyssey)</option>
                </select>
              </div>
            </div>

            <div className="flex-1 bg-surface-container-low/70 rounded-lg p-3 flex flex-col justify-center hover:bg-surface-container-low transition-colors">
              <label className="text-[11px] uppercase tracking-widest text-secondary font-semibold">
                Seat Vacancy Status
              </label>
              <div className="flex items-center gap-2 mt-1">
                <span className="material-symbols-outlined text-[18px] text-primary-container">
                  airline_seat_recline_extra
                </span>
                <select
                  value={vacancyFilter}
                  onChange={(e) => setVacancyFilter(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none cursor-pointer"
                >
                  <option value="all">All Guaranteed Departures</option>
                  <option value="urgent">2 – 4 Seats Left (Urgent)</option>
                  <option value="open">Available Seats (5+)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center">
              <button
                type="button"
                onClick={resetFilters}
                className="w-full lg:w-auto h-full px-6 py-3 bg-primary-container text-on-primary hover:bg-primary text-sm font-semibold rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">restart_alt</span>
                <span>Reset Filters</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Section: Signature Group Holiday Packages */}
      <section className="w-full bg-surface py-10">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] text-on-tertiary-container uppercase tracking-widest font-bold">
                Confirmed Small Groups
              </span>
              <h2 className="font-serif-display text-[32px] text-primary font-medium tracking-tight mt-1">
                Signature Group Holiday Packages
              </h2>
              <p className="text-sm text-secondary mt-1">
                Intimate groups capped at 10–14 travelers. High-end vehicle fleet included with hand-selected boutique stays.
              </p>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant text-xs font-semibold">
              <span className="material-symbols-outlined text-[18px] text-primary-container">verified_user</span>
              <span>Guaranteed Departures · Direct Alba Concierge Desk</span>
            </div>
          </div>

          {filteredPackages.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-2xl p-12 text-center shadow-sm">
              <span className="material-symbols-outlined text-[40px] text-primary-container mb-2">explore_off</span>
              <h3 className="font-serif-display text-[22px] text-on-surface font-semibold">
                No departures match your selected filters
              </h3>
              <p className="text-sm text-secondary mt-2 max-w-md mx-auto">
                Reset the filter bar to view all 6 confirmed group departures or build a bespoke route for your exact dates.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-sm font-semibold cursor-pointer"
                >
                  Show All Packages
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="px-6 py-2.5 rounded-full bg-surface-container text-on-surface text-sm font-semibold cursor-pointer"
                >
                  Request Custom Dates
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPackages.map((pkg) => {
                const isSaved = wishlistPackageIds.includes(pkg.id);
                const pct = Math.round((pkg.bookedSeats / pkg.maxGuests) * 100);
                const seatsLeft = Math.max(0, pkg.maxGuests - pkg.bookedSeats);
                const badgeText =
                  seatsLeft <= 3
                    ? `Only ${seatsLeft} ${seatsLeft === 1 ? 'Seat' : 'Seats'} Left! (${pkg.bookedSeats}/${pkg.maxGuests})`
                    : pkg.urgencyBadge;

                return (
                  <div
                    key={pkg.id}
                    className="group bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(22,78,67,0.04)] hover:shadow-[0_12px_32px_rgba(22,78,67,0.09)] transition-all flex flex-col"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <div onClick={() => onViewPackage(pkg)} className="w-full h-full cursor-pointer">
                        <ResilientImage
                          src={pkg.imageUrl}
                          alt={pkg.imageAlt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          fallbackLabel={pkg.title}
                        />
                      </div>

                      <div className="absolute top-3 left-3">
                        <span
                          className={`text-[11px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wider shadow-sm ${
                            pkg.urgencyTone === 'urgent'
                              ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                              : pkg.urgencyTone === 'featured'
                                ? 'bg-surface-container-highest text-primary-container'
                                : 'bg-surface-container-low text-primary-container'
                          }`}
                        >
                          {badgeText}
                        </span>
                      </div>

                      <button
                        type="button"
                        aria-label={`Save ${pkg.title} to Wishlist`}
                        onClick={() => onToggleWishlist(pkg.id)}
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/85 backdrop-blur-md transition-colors flex items-center justify-center cursor-pointer ${
                          isSaved ? 'text-rose-600' : 'text-on-surface hover:text-rose-600'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          favorite
                        </span>
                      </button>

                      <div className="absolute bottom-3 left-3 bg-inverse-surface/85 backdrop-blur-sm text-inverse-on-surface text-[11px] font-semibold px-3 py-1 rounded-md flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[15px] text-primary-fixed">timer</span>
                        <span>{pkg.durationLabel}</span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-1.5 text-on-tertiary-container text-[11px] font-semibold uppercase tracking-wider mb-1">
                          <span>{pkg.kicker}</span>
                          <span>·</span>
                          <span>Small Group Max {pkg.maxGuests}</span>
                        </div>

                        <h3
                          onClick={() => onViewPackage(pkg)}
                          className="font-serif-display text-[20px] text-on-surface font-semibold group-hover:text-primary-container transition-colors cursor-pointer"
                        >
                          {pkg.title}
                        </h3>

                        <div className="mt-3 flex flex-col gap-1.5 text-secondary text-xs">
                          {pkg.inclusions.map((inc) => (
                            <div key={inc.label} className="flex items-center gap-2">
                              <span className="material-symbols-outlined text-[16px] text-primary-container shrink-0">
                                {inc.icon}
                              </span>
                              <span className="truncate">{inc.label}</span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 bg-surface-container-low rounded-lg p-2.5">
                          <div className="flex justify-between items-center text-[11px] font-semibold mb-1.5">
                            <span className="text-tertiary-container">Seat Capacity</span>
                            <span className="text-on-surface tabular-nums">
                              {pct}% Booked ({pkg.bookedSeats} / {pkg.maxGuests})
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-primary-container to-tertiary-container rounded-full transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 flex flex-col gap-3">
                        <div className="flex items-baseline justify-between">
                          <div>
                            <span className="text-[11px] text-secondary block uppercase tracking-wider font-semibold">
                              All-inclusive bundle
                            </span>
                            <div className="flex items-baseline gap-1">
                              <span className="font-serif-display text-[24px] text-primary font-bold tabular-nums">
                                {formatPrice(pkg.priceEur, currency)}
                              </span>
                              <span className="text-xs text-secondary">/ person</span>
                            </div>
                          </div>
                          <span className="text-[11px] text-primary-container bg-primary-fixed/40 px-2.5 py-0.5 rounded font-bold uppercase">
                            {pkg.valueTag}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => onViewPackage(pkg)}
                            className="w-full py-2.5 px-3 bg-surface-container-low hover:bg-surface-container-high text-primary-container text-xs rounded-lg transition-colors text-center font-semibold cursor-pointer"
                          >
                            View Details
                          </button>
                          <button
                            type="button"
                            disabled={seatsLeft === 0}
                            onClick={() => onReservePackage(pkg)}
                            className="w-full py-2.5 px-3 bg-primary-container hover:bg-primary disabled:opacity-50 text-on-primary text-xs rounded-lg shadow-sm transition-all text-center font-semibold flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <span>{seatsLeft === 0 ? 'Sold Out' : 'Reserve Seat'}</span>
                            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section: The Alba Group Guarantee */}
      <section className="w-full bg-surface-container-low py-16">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center">
            <span className="text-[11px] uppercase tracking-widest text-primary-container font-bold">
              Bespoke Standard
            </span>
            <h2 className="font-serif-display text-[32px] text-primary font-medium tracking-tight mt-1">
              The Alba Group Guarantee
            </h2>
            <p className="text-base text-secondary mt-2">
              Every departure is managed directly by our localized Riviera team, guaranteeing zero middlemen markups and uninterrupted white-glove logistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-7 rounded-xl shadow-[0_2px_8px_rgba(22,78,67,0.03)] flex flex-col gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-fixed/50 flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-[24px]">savings</span>
              </div>
              <h3 className="font-serif-display text-[20px] text-on-surface font-semibold">
                Transparent Bundling That Saves 25%
              </h3>
              <p className="text-sm text-secondary leading-relaxed">
                By bundling boutique lodging directly with our private transport and licensed maritime charters, we eliminate third-party commission overheads and pass savings straight to your seat.
              </p>
              <div className="pt-2 flex items-center gap-1.5 text-primary-container text-xs font-semibold">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>No hidden port dues or local city taxes</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-7 rounded-xl shadow-[0_2px_8px_rgba(22,78,67,0.03)] flex flex-col gap-3">
              <div className="w-12 h-12 rounded-full bg-tertiary-fixed/60 flex items-center justify-center text-tertiary-container">
                <span className="material-symbols-outlined text-[24px]">person_check</span>
              </div>
              <h3 className="font-serif-display text-[20px] text-on-surface font-semibold">
                Zero Single Supplement on Matched Twins
              </h3>
              <p className="text-sm text-secondary leading-relaxed">
                Traveling solo? Opt for our matched same-gender twin sharing with fellow boutique travelers and never pay a penalty single fee. Private en-suite room upgrades remain transparently priced.
              </p>
              <div className="pt-2 flex items-center gap-1.5 text-tertiary-container text-xs font-semibold">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>Flexible solo traveler pairing desk</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-7 rounded-xl shadow-[0_2px_8px_rgba(22,78,67,0.03)] flex flex-col gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-[24px]">shield_lock</span>
              </div>
              <h3 className="font-serif-display text-[20px] text-on-surface font-semibold">
                Verified 100% Insured Modern Fleet
              </h3>
              <p className="text-sm text-secondary leading-relaxed">
                All Mercedes-Benz and 4x4 Land Cruisers undergo bi-weekly safety certifications. Maritime catamarans and motor yachts carry comprehensive EU standard marine liability protection.
              </p>
              <div className="pt-2 flex items-center gap-1.5 text-primary-container text-xs font-semibold">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>Comprehensive full collision &amp; marine cover</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Planner & Custom Group Call-to-Action */}
      <section className="w-full bg-surface py-14">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
          <div className="bg-surface-container-high rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-2xl flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-primary-container text-[11px] font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">diversity_3</span>
                <span>Private Parties, Families &amp; Corporate Retreats</span>
              </div>
              <h2 className="font-serif-display text-[32px] text-primary font-semibold tracking-tight leading-tight">
                Have a Private Custom Group of 6+ or Want a Bespoke Route?
              </h2>
              <p className="text-base text-secondary leading-relaxed mt-1">
                Lock in an entire villa buyout, commission your private skipper, or calibrate hiking intensities. Tell us your party size and preferred travel rhythm—we&apos;ll build the route.
              </p>
              <div className="flex flex-wrap items-center gap-5 mt-3 text-on-surface text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-primary-container">done_all</span>
                  <span>Tailored Fleet Vehicles</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-primary-container">done_all</span>
                  <span>Private Yacht Charters</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-primary-container">done_all</span>
                  <span>Sommelier Dining</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact-us')}
                className="px-7 py-3.5 bg-primary-container hover:bg-primary text-on-primary text-sm rounded-full shadow-[0_4px_12px_rgba(22,78,67,0.15)] transition-all text-center font-semibold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">explore</span>
                <span>Plan Your Trip With Our Concierge</span>
              </button>
              <button
                type="button"
                onClick={onOpenVideoConsult}
                className="px-7 py-3.5 bg-surface-container-lowest hover:bg-surface text-primary-container text-sm rounded-full shadow-sm transition-all text-center font-semibold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">call</span>
                <span>Schedule Direct Video Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
