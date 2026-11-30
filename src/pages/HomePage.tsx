import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  CURRENCY_META,
  HERO_IMAGE_URL,
  HOME_FEATURED_IMAGES,
  PILLAR_IMAGES,
  REVIEWS,
  formatPrice,
} from '../data/albaData';
import { CurrencyCode, RouteId, TravelPackage } from '../types';

interface HomePageProps {
  currency: CurrencyCode;
  packages: TravelPackage[];
  onNavigate: (route: RouteId) => void;
  onSearchVehicle: (hub: string, category: string) => void;
  onSearchPackages: (region: string) => void;
  onReservePackage: (pkg: TravelPackage) => void;
  onViewPackage: (pkg: TravelPackage) => void;
  onPrefillPlanner: (style: 'bespoke' | 'self-drive' | 'chauffeur' | 'group') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currency,
  packages,
  onNavigate,
  onSearchVehicle,
  onSearchPackages,
  onReservePackage,
  onViewPackage,
  onPrefillPlanner,
}) => {
  const [heroTab, setHeroTab] = useState<'vehicle' | 'package' | 'custom'>('vehicle');

  // Search console state
  const [pickupHub, setPickupHub] = useState('tia');
  const [pickupDate, setPickupDate] = useState('2025-06-14');
  const [returnDate, setReturnDate] = useState('2025-06-21');
  const [vehicleCategory, setVehicleCategory] = useState('Heavy Duty 4x4');

  const [packageRoute, setPackageRoute] = useState('riviera');
  const [packageMonth, setPackageMonth] = useState('July / August 2025');
  const [packageGroupSize, setPackageGroupSize] = useState('2 Guests (Small Group max 12)');

  const [customStyle, setCustomStyle] = useState<'chauffeur' | 'self-drive' | 'bespoke' | 'group'>('chauffeur');
  const [customBudget, setCustomBudget] = useState('€2,500 - €5,000 / couple');

  // Interactive dossier day highlight
  const [activeDossierDay, setActiveDossierDay] = useState<number>(0);

  const featuredPackages = [
    {
      pkg: packages[0],
      image: HOME_FEATURED_IMAGES.dhermi,
      badge: `Only ${Math.max(1, packages[0].maxGuests - packages[0].bookedSeats)} seats left!`,
      badgeUrgent: true,
      days: '7 Days / 6 Nights',
      route: 'Vlorë • Dhërmi • Sarandë',
      title: 'Riviera Escape & Secret Bays',
      barColor: 'bg-tertiary',
    },
    {
      pkg: packages[1],
      image: HOME_FEATURED_IMAGES.valbona,
      badge: `${Math.max(1, packages[1].maxGuests - packages[1].bookedSeats)} seats left`,
      badgeUrgent: true,
      days: '5 Days / 4 Nights',
      route: 'Shkodër • Theth • Valbona',
      title: 'Alps & Valbona Pass Trek',
      barColor: 'bg-primary-container',
    },
    {
      pkg: packages[3],
      image: HOME_FEATURED_IMAGES.berat,
      badge: 'Departing Aug 05',
      badgeUrgent: false,
      days: '6 Days / 5 Nights',
      route: 'Berat • Apollonia • Çobo Winery',
      title: 'Heritage, Cellars & Olive Groves',
      barColor: 'bg-primary-container',
    },
  ];

  const dossierDays = [
    {
      badge: 'Day 1-3',
      title: 'Private Villa in Palasë • Toyota Prado',
      desc: 'VIP tarmac transfer at TIA, sunset seafood dinner on cliff.',
    },
    {
      badge: 'Day 4',
      title: 'Private Lagoon Catamaran Charter',
      desc: 'Skipper Marko to secluded Pirate Cave & Grama Bay.',
    },
    {
      badge: 'Day 5-7',
      title: 'Boutique Castle Stay in Gjirokastër',
      desc: 'Historic master suite with curated wine cellar tasting.',
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION WITH INTEGRATED SEARCH WIDGET */}
      <section className="relative w-full -mt-20 overflow-hidden bg-surface">
        <div className="relative w-full min-h-[720px] lg:min-h-[820px] flex items-center justify-center">
          <div className="absolute inset-0 w-full h-full">
            <ResilientImage
              src={HERO_IMAGE_URL}
              alt="Cinematic aerial panoramic view of the Albanian Riviera coastline near Ksamil and Himarë"
              className="w-full h-full object-cover scale-105"
              fallbackLabel="Albanian Riviera Coastline"
              fallbackIcon="sailing"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/45 to-surface" />

          <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 lg:px-8 pt-36 pb-24 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 bg-surface-container-lowest/20 backdrop-blur-md px-4 py-1.5 rounded-full text-primary-fixed mb-4 shadow-sm">
              <span className="material-symbols-outlined text-[16px] text-tertiary-fixed-dim">award_star</span>
              <span className="text-[11px] font-bold tracking-widest uppercase text-surface-bright">
                Bespoke Riviera Expeditions &amp; Fleets
              </span>
            </div>

            <h1 className="font-serif-display text-[38px] sm:text-[48px] lg:text-[56px] text-surface-bright font-semibold max-w-4xl tracking-tight leading-[1.08] drop-shadow-md [text-wrap:balance]">
              Your Journey. Your Way. <br className="hidden sm:inline" />
              <span className="italic font-normal text-primary-fixed">Discover More.</span>
            </h1>

            <p className="text-base sm:text-lg text-surface-container-low max-w-2xl mt-4 font-normal leading-relaxed drop-shadow-sm">
              Curated boutique travel across Albania. Handpicked private cliffside villas, premium 4WD expedition fleets, and intimate group holiday departures.
            </p>

            {/* SEARCH & DISCOVERY CONSOLE */}
            <div className="w-full max-w-5xl mt-10 text-left">
              <div className="inline-flex flex-wrap p-1.5 bg-surface-container-lowest/85 backdrop-blur-xl rounded-2xl sm:rounded-full shadow-lg mb-3 gap-1">
                <button
                  type="button"
                  onClick={() => setHeroTab('vehicle')}
                  className={`flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    heroTab === 'vehicle'
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">directions_car</span>
                  <span>Vehicle Rental</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHeroTab('package')}
                  className={`flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    heroTab === 'package'
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">groups</span>
                  <span>Group Holiday Packages</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ml-1 ${
                      heroTab === 'package'
                        ? 'bg-surface-container-lowest/20 text-primary-fixed'
                        : 'bg-tertiary-container/15 text-tertiary-container'
                    }`}
                  >
                    Live Seats
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setHeroTab('custom')}
                  className={`flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    heroTab === 'custom'
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">edit_calendar</span>
                  <span>Custom Trip Planner</span>
                </button>
              </div>

              {/* Tab 1: Vehicle Rental Console */}
              {heroTab === 'vehicle' && (
                <div className="bg-surface-container-lowest rounded-2xl p-4 lg:p-6 shadow-xl grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div className="flex flex-col bg-surface-container-low px-4 py-3 rounded-xl hover:bg-surface-container transition-colors">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Pickup &amp; Return Hub
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="material-symbols-outlined text-[20px] text-primary-container">location_on</span>
                      <select
                        value={pickupHub}
                        onChange={(e) => setPickupHub(e.target.value)}
                        className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                      >
                        <option value="tia">Tirana Intl. Airport (TIA)</option>
                        <option value="sarande">Sarandë Ferry Terminal</option>
                        <option value="vlore">Vlorë Coastal Marina</option>
                        <option value="tirana-dt">Tirana Downtown Lounge</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col bg-surface-container-low px-4 py-3 rounded-xl hover:bg-surface-container transition-colors">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Dates &amp; Duration
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="material-symbols-outlined text-[18px] text-primary-container shrink-0">
                        calendar_month
                      </span>
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        aria-label="Pickup Date"
                        className="bg-transparent text-xs text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                      />
                      <span className="text-secondary text-xs">–</span>
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        aria-label="Return Date"
                        className="bg-transparent text-xs text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col bg-surface-container-low px-4 py-3 rounded-xl hover:bg-surface-container transition-colors">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Vehicle Category
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="material-symbols-outlined text-[20px] text-primary-container">
                        directions_car
                      </span>
                      <select
                        value={vehicleCategory}
                        onChange={(e) => setVehicleCategory(e.target.value)}
                        className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                      >
                        <option value="Heavy Duty 4x4">Premium 4WD (Toyota Prado)</option>
                        <option value="Compact SUV">Coastal SUV (VW T-Roc / Q5)</option>
                        <option value="Luxury Sedan">Executive (Mercedes C-Class)</option>
                        <option value="Executive Minivans">Chauffeur V-Class Van</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSearchVehicle(pickupHub, vehicleCategory)}
                    className="w-full h-14 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01] cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">search</span>
                    <span>Check Availability</span>
                  </button>
                </div>
              )}

              {/* Tab 2: Group Holiday Packages Console */}
              {heroTab === 'package' && (
                <div className="bg-surface-container-lowest rounded-2xl p-4 lg:p-6 shadow-xl grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div className="flex flex-col bg-surface-container-low px-4 py-3 rounded-xl hover:bg-surface-container transition-colors">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Riviera Route
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="material-symbols-outlined text-[20px] text-primary-container">map</span>
                      <select
                        value={packageRoute}
                        onChange={(e) => setPackageRoute(e.target.value)}
                        className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                      >
                        <option value="riviera">South Ionian Odyssey (4–8 Days)</option>
                        <option value="alps">Albanian Alps &amp; Valbona Trek (5 Days)</option>
                        <option value="unesco">Heritage &amp; Wine Cellars (3 Days)</option>
                        <option value="sarande">Sarandë &amp; Ksamil Islands (4 Days)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col bg-surface-container-low px-4 py-3 rounded-xl hover:bg-surface-container transition-colors">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Travel Month
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="material-symbols-outlined text-[20px] text-primary-container">date_range</span>
                      <select
                        value={packageMonth}
                        onChange={(e) => setPackageMonth(e.target.value)}
                        className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                      >
                        <option>July / August 2025</option>
                        <option>June 2025</option>
                        <option>September 2025 (Harvest)</option>
                        <option>October 2025</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col bg-surface-container-low px-4 py-3 rounded-xl hover:bg-surface-container transition-colors">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Group Size
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="material-symbols-outlined text-[20px] text-primary-container">person_add</span>
                      <select
                        value={packageGroupSize}
                        onChange={(e) => setPackageGroupSize(e.target.value)}
                        className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                      >
                        <option>1 Guest (Matched Twin)</option>
                        <option>2 Guests (Small Group max 12)</option>
                        <option>4 Guests (Private Duo)</option>
                        <option>6+ Guests (Private Buyout)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSearchPackages(packageRoute)}
                    className="w-full h-14 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01] cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">explore</span>
                    <span>Find Guaranteed Tours</span>
                  </button>
                </div>
              )}

              {/* Tab 3: Custom Trip Planner Console */}
              {heroTab === 'custom' && (
                <div className="bg-surface-container-lowest rounded-2xl p-4 lg:p-6 shadow-xl grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div className="flex flex-col bg-surface-container-low px-4 py-3 rounded-xl hover:bg-surface-container transition-colors">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Travel Style
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="material-symbols-outlined text-[20px] text-primary-container">hotel_class</span>
                      <select
                        value={customStyle}
                        onChange={(e) =>
                          setCustomStyle(e.target.value as 'chauffeur' | 'self-drive' | 'bespoke' | 'group')
                        }
                        className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                      >
                        <option value="chauffeur">Private Coastal Villas + Yacht</option>
                        <option value="self-drive">Self-Drive 4x4 Mountain Escape</option>
                        <option value="bespoke">Gourmet &amp; Wine Immersion</option>
                        <option value="group">Curated Small Group Cohort</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col bg-surface-container-low px-4 py-3 rounded-xl hover:bg-surface-container transition-colors">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Target Budget
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="material-symbols-outlined text-[20px] text-primary-container">payments</span>
                      <select
                        value={customBudget}
                        onChange={(e) => setCustomBudget(e.target.value)}
                        className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                      >
                        <option>€2,500 - €5,000 / couple</option>
                        <option>€1,500 - €2,500 / couple</option>
                        <option>€5,000+ (Yacht &amp; Villa Buyout)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col bg-surface-container-low px-4 py-3 rounded-xl">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Concierge Turnaround
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="material-symbols-outlined text-[20px] text-primary-container">schedule</span>
                      <span className="text-sm text-on-surface font-semibold">Dossier in &lt; 24 Hours</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onPrefillPlanner(customStyle)}
                    className="w-full h-14 bg-tertiary-container hover:bg-tertiary text-on-tertiary text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.01] cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
                    <span>Get Bespoke Proposal</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* LIVE DEPARTURES BAR */}
      <section className="w-full bg-surface-container-high py-3.5 overflow-hidden border-y border-outline-variant/30">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <span className="material-symbols-outlined text-[18px] text-tertiary-container">sensors</span>
            <span className="text-xs uppercase tracking-wider text-tertiary-container font-bold">
              Upcoming Departures
            </span>
          </div>

          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar w-full md:w-auto py-1 text-on-surface">
            <button
              type="button"
              onClick={() => onViewPackage(packages[0])}
              className="flex items-center gap-2 shrink-0 hover:text-primary-container transition-colors cursor-pointer text-left"
            >
              <span className="text-xs font-bold text-tertiary-container">Only 2 seats left</span>
              <span className="text-xs font-semibold">Riviera Escape (July 12)</span>
              <span className="text-xs text-secondary tabular-nums">
                from {formatPrice(380, currency)} / pp
              </span>
            </button>

            <div className="h-4 w-px bg-outline-variant hidden sm:block shrink-0" />

            <button
              type="button"
              onClick={() => onViewPackage(packages[1])}
              className="flex items-center gap-2 shrink-0 hover:text-primary-container transition-colors cursor-pointer text-left"
            >
              <span className="text-xs font-bold text-tertiary-container">4 seats remaining</span>
              <span className="text-xs font-semibold">Alps &amp; Valbona Pass (July 18)</span>
              <span className="text-xs text-secondary tabular-nums">
                from {formatPrice(320, currency)} / pp
              </span>
            </button>

            <div className="h-4 w-px bg-outline-variant hidden sm:block shrink-0" />

            <button
              type="button"
              onClick={() => onViewPackage(packages[5])}
              className="flex items-center gap-2 shrink-0 hover:text-primary-container transition-colors cursor-pointer text-left"
            >
              <span className="text-xs font-bold text-primary-container">Guaranteed Run</span>
              <span className="text-xs font-semibold">Grand Odyssey (Aug 02)</span>
              <span className="text-xs text-secondary tabular-nums">
                from {formatPrice(890, currency)} / pp
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('package')}
            className="hidden lg:flex items-center gap-1 text-primary-container text-xs font-bold hover:underline shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>View All Departures</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* HIGHLIGHTS SECTION: 4 CURATED TRAVEL PILLARS */}
      <section className="w-full max-w-[1320px] mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-primary-container font-bold">
              The Alba Standard
            </span>
            <h2 className="font-serif-display text-[32px] text-on-surface font-semibold tracking-tight mt-1">
              Curated Travel Pillars
            </h2>
            <p className="text-base text-secondary mt-2 max-w-xl">
              Every journey along the Riviera is thoughtfully supported by sovereign fleet logistics, luxury seaside quarters, and dedicated in-region hosts.
            </p>
          </div>
          <div className="flex items-center gap-2 text-secondary text-xs font-semibold">
            <span>Tailored Mediterranean Hospitality</span>
            <span className="material-symbols-outlined text-[18px] text-primary-container">verified</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Pillar 1: Book a Vehicle */}
          <div
            onClick={() => onNavigate('vehicle')}
            className="group flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <div className="relative h-60 w-full overflow-hidden">
              <ResilientImage
                src={PILLAR_IMAGES.vehicle}
                alt="Premium SUV parked along scenic Albanian Riviera coastal road"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackLabel="Riviera SUV Fleet"
                fallbackIcon="directions_car"
              />
              <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-md">
                <span className="text-[11px] text-primary-container font-bold uppercase tracking-wider">
                  Fleet Hub
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-serif-display text-[20px] text-on-surface font-semibold group-hover:text-primary-container transition-colors">
                  Book a Vehicle
                </h3>
                <p className="text-sm text-secondary mt-2 leading-relaxed">
                  Toyota Prado 4x4s, VW T-Roc crossovers, Mercedes sedans, or dedicated chauffeur transfers directly from Tirana Airport.
                </p>
                <p className="text-xs text-on-surface-variant font-medium mt-4">
                  Unlimited Km · Full CDW 0-Deductible · Port Delivery
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-outline-variant/25 flex items-center justify-between">
                <span className="text-sm text-primary-container font-bold tabular-nums">
                  From {formatPrice(45, currency)} / day
                </span>
                <span className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </span>
              </div>
            </div>
          </div>

          {/* Pillar 2: Group Holiday Packages */}
          <div
            onClick={() => onNavigate('package')}
            className="group flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <div className="relative h-60 w-full overflow-hidden">
              <ResilientImage
                src={PILLAR_IMAGES.package}
                alt="Small group of travelers enjoying sunset wine dinner in Himarë"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackLabel="Small Group Holidays"
                fallbackIcon="groups"
              />
              <div className="absolute top-3 left-3 bg-tertiary-container text-on-tertiary px-3 py-1 rounded-md shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider">Max 12 Guests</span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-serif-display text-[20px] text-on-surface font-semibold group-hover:text-primary-container transition-colors">
                  Group Holiday Packages
                </h3>
                <p className="text-sm text-secondary mt-2 leading-relaxed">
                  Intimate scheduled group departures. Carefully matched companions, certified local hosts, boutique seaside hotel bookings, and private transfers.
                </p>
                <p className="text-xs text-on-surface-variant font-medium mt-4">
                  Live Seat Count · Boutique Stays · Tasting Menus
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-outline-variant/25 flex items-center justify-between">
                <span className="text-sm text-primary-container font-bold tabular-nums">
                  From {formatPrice(320, currency)} / person
                </span>
                <span className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </span>
              </div>
            </div>
          </div>

          {/* Pillar 3: Custom Trip Planner */}
          <div
            onClick={() => onPrefillPlanner('bespoke')}
            className="group flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <div className="relative h-60 w-full overflow-hidden">
              <ResilientImage
                src={PILLAR_IMAGES.custom}
                alt="Luxury Mediterranean cliff villa with infinity pool overlooking the Ionian Sea"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackLabel="Bespoke Cliff Villas"
                fallbackIcon="villa"
              />
              <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-md">
                <span className="text-[11px] text-primary-container font-bold uppercase tracking-wider">
                  Tailor-Made
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-serif-display text-[20px] text-on-surface font-semibold group-hover:text-primary-container transition-colors">
                  Custom Trip Planner
                </h3>
                <p className="text-sm text-secondary mt-2 leading-relaxed">
                  Bespoke independent journeys crafted around your exact rhythm. Private villas, helicopter hops, wine cellars, and personal 24/7 concierge support.
                </p>
                <p className="text-xs text-on-surface-variant font-medium mt-4">
                  Dedicated Specialist · Private Villas · 24h Delivery
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-outline-variant/25 flex items-center justify-between">
                <span className="text-sm text-primary-container font-bold">100% Customized</span>
                <span className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </span>
              </div>
            </div>
          </div>

          {/* Pillar 4: Coastal & Marine Charters */}
          <div
            onClick={() => onPrefillPlanner('chauffeur')}
            className="group flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <div className="relative h-60 w-full overflow-hidden">
              <ResilientImage
                src={PILLAR_IMAGES.charter}
                alt="Private luxury motor yacht anchoring in Gjipe Beach canyon bay"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackLabel="Ionian Marine Charters"
                fallbackIcon="directions_boat"
              />
              <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-md">
                <span className="text-[11px] text-primary-container font-bold uppercase tracking-wider">
                  Private Skipper
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-serif-display text-[20px] text-on-surface font-semibold group-hover:text-primary-container transition-colors">
                  Coastal &amp; Marine Charters
                </h3>
                <p className="text-sm text-secondary mt-2 leading-relaxed">
                  Skippered catamaran excursions, private speedboats to inaccessible hidden coves like Gjipe and Grama Bay, and sunset champagne cruises.
                </p>
                <p className="text-xs text-on-surface-variant font-medium mt-4">
                  Fuel Included · Seabob &amp; SUPs · Secluded Coves
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-outline-variant/25 flex items-center justify-between">
                <span className="text-sm text-primary-container font-bold tabular-nums">
                  From {formatPrice(550, currency)} / day
                </span>
                <span className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED GROUP HOLIDAY PACKAGES SHOWCASE */}
      <section className="w-full bg-surface-container-low py-16">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-tertiary-container text-[11px] uppercase tracking-widest font-bold mb-1">
                <span className="material-symbols-outlined text-[16px]">hourglass_top</span>
                <span>Guaranteed Small Group Departures</span>
              </div>
              <h2 className="font-serif-display text-[36px] sm:text-[40px] text-on-surface font-semibold tracking-tight leading-tight">
                Featured Group Holiday Packages
              </h2>
              <p className="text-base text-secondary max-w-2xl mt-2">
                Shared camaraderie without the crowds. Group limits capped at 12 travelers with sovereign transport and private villa accommodations.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('package')}
                className="inline-flex items-center gap-2 bg-surface-container-lowest hover:bg-surface text-primary-container text-sm font-semibold px-6 py-3 rounded-full shadow-sm hover:shadow transition-all cursor-pointer whitespace-nowrap"
              >
                <span>View All Group Holiday Packages</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredPackages.map((item) => {
              const pct = Math.round((item.pkg.bookedSeats / item.pkg.maxGuests) * 100);
              return (
                <div
                  key={item.pkg.id}
                  className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div
                    onClick={() => onViewPackage(item.pkg)}
                    className="relative h-64 w-full overflow-hidden cursor-pointer"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      fallbackLabel={item.title}
                    />
                    <div
                      className={`absolute top-3 left-3 px-3 py-1 rounded-md shadow-sm ${
                        item.badgeUrgent
                          ? 'bg-tertiary-container text-on-tertiary'
                          : 'bg-surface-container-lowest/92 backdrop-blur-md text-primary-container'
                      }`}
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider">{item.badge}</span>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-surface-container-lowest/92 backdrop-blur-md px-3 py-1 rounded-md text-on-surface">
                      <span className="text-[11px] font-bold">{item.days}</span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between text-secondary text-xs mb-1.5">
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] text-primary-container">
                            location_on
                          </span>
                          <span>{item.route}</span>
                        </span>
                        <span className="flex items-center gap-1 text-primary-container font-bold tabular-nums">
                          <span className="material-symbols-outlined text-[15px]">star</span>
                          {item.pkg.rating.toFixed(2)}
                        </span>
                      </div>

                      <h3
                        onClick={() => onViewPackage(item.pkg)}
                        className="font-serif-display text-[20px] text-on-surface font-semibold cursor-pointer hover:text-primary-container transition-colors"
                      >
                        {item.title}
                      </h3>
                      <p className="text-sm text-secondary mt-2 line-clamp-2">{item.pkg.description}</p>

                      <div className="mt-4 bg-surface-container rounded-full p-1 flex items-center gap-2">
                        <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden flex">
                          <div className={`${item.barColor} h-full rounded-full`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-[11px] text-on-surface font-bold whitespace-nowrap pr-2 tabular-nums">
                          {item.pkg.bookedSeats}/{item.pkg.maxGuests} Booked
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 pt-3 border-t border-outline-variant/25 flex items-center justify-between">
                      <div>
                        <span className="text-xs text-secondary block">All-inclusive from</span>
                        <p className="font-serif-display text-[22px] text-primary font-bold leading-none mt-0.5 tabular-nums">
                          {formatPrice(item.pkg.priceEur, currency)}{' '}
                          <span className="font-sans text-xs text-secondary font-normal">/ person</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onReservePackage(item.pkg)}
                        className="bg-primary-container hover:bg-primary text-on-primary text-xs font-semibold px-4 py-2.5 rounded-full transition-all cursor-pointer whitespace-nowrap"
                      >
                        Reserve Seat
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLAN YOUR TRIP BESPOKE ITINERARY BANNER */}
      <section className="w-full max-w-[1320px] mx-auto px-6 lg:px-8 py-16">
        <div className="relative bg-primary text-on-primary rounded-3xl p-8 lg:p-14 overflow-hidden shadow-2xl">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-primary-container/60 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-tertiary-container/30 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col">
              <div className="inline-flex items-center gap-2 bg-surface-container-lowest/15 backdrop-blur-md px-3.5 py-1 rounded-md text-primary-fixed w-fit mb-3">
                <span className="material-symbols-outlined text-[16px]">design_services</span>
                <span className="text-[11px] font-bold uppercase tracking-widest">Bespoke Concierge</span>
              </div>
              <h2 className="font-serif-display text-[32px] lg:text-[40px] text-surface-bright font-semibold tracking-tight leading-tight [text-wrap:balance]">
                Craft Your Bespoke <br className="hidden sm:inline" />
                Mediterranean Itinerary
              </h2>
              <p className="text-base text-surface-container-low max-w-xl mt-3 font-light leading-relaxed">
                Skip prefabricated packages. Build an itinerary strictly calibrated to your dates, preferences, and pace. Complete our 2-minute questionnaire and receive a complete private route dossier within 24 hours.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                <div className="flex flex-col bg-surface-container-lowest/10 p-4 rounded-xl backdrop-blur-sm">
                  <span className="font-serif-display text-[20px] text-primary-fixed font-bold">01</span>
                  <p className="text-sm text-surface-bright font-semibold mt-1">Choose Locations</p>
                  <p className="text-xs text-surface-container-high mt-1">
                    Riviera coves, Northern Alps, or historic vineyards.
                  </p>
                </div>
                <div className="flex flex-col bg-surface-container-lowest/10 p-4 rounded-xl backdrop-blur-sm">
                  <span className="font-serif-display text-[20px] text-primary-fixed font-bold">02</span>
                  <p className="text-sm text-surface-bright font-semibold mt-1">Select Fleet &amp; Stay</p>
                  <p className="text-xs text-surface-container-high mt-1">
                    Self-drive luxury 4WD or dedicated private chauffeur.
                  </p>
                </div>
                <div className="flex flex-col bg-surface-container-lowest/10 p-4 rounded-xl backdrop-blur-sm">
                  <span className="font-serif-display text-[20px] text-primary-fixed font-bold">03</span>
                  <p className="text-sm text-surface-bright font-semibold mt-1">Dossier in 24h</p>
                  <p className="text-xs text-surface-container-high mt-1">
                    Detailed daily map, verified vouchers &amp; direct WhatsApp desk.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest text-primary text-sm font-semibold px-8 py-3.5 rounded-full shadow-lg hover:bg-surface-bright hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px] text-primary-container">rocket_launch</span>
                  <span>Launch Trip Planner</span>
                </button>
                <div className="flex items-center gap-2 text-surface-container-low px-2">
                  <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim">verified</span>
                  <span className="text-xs font-medium">No commitment required · Tailored free estimate</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Preview */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-surface-container-lowest rounded-2xl p-6 text-on-surface shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container">
                      <span className="material-symbols-outlined text-[18px]">auto_stories</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">Sample Concierge Dossier</h4>
                      <p className="text-xs text-secondary">Prepared for Guest Dr. Miller (Munich)</p>
                    </div>
                  </div>
                  <span className="text-[11px] bg-primary-fixed text-on-primary-fixed px-2.5 py-0.5 rounded font-bold">
                    Bespoke
                  </span>
                </div>

                <div className="flex flex-col gap-2.5 mt-4">
                  {dossierDays.map((day, idx) => (
                    <button
                      key={day.badge}
                      type="button"
                      onClick={() => setActiveDossierDay(idx)}
                      className={`text-left flex items-start gap-3 p-3 rounded-xl transition-all cursor-pointer ${
                        activeDossierDay === idx
                          ? 'bg-primary-fixed/35 ring-1 ring-primary-container/30'
                          : 'bg-surface-container-low hover:bg-surface-container'
                      }`}
                    >
                      <span className="text-xs font-bold text-primary-container bg-surface-container-lowest px-2.5 py-1 rounded shrink-0 tabular-nums">
                        {day.badge}
                      </span>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-on-surface">{day.title}</p>
                        <p className="text-xs text-secondary mt-0.5">{day.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-outline-variant/25 flex items-center justify-between text-secondary">
                  <span className="text-xs flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-primary-container">support_agent</span>
                    <span>Includes 24/7 dedicated liaison</span>
                  </span>
                  <span className="text-xs font-bold text-primary-container">100% Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF & REVIEWS GRID */}
      <section className="w-full max-w-[1320px] mx-auto px-6 lg:px-8 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-primary-container font-bold">
              Guest Experiences
            </span>
            <h2 className="font-serif-display text-[32px] text-on-surface font-semibold tracking-tight mt-1">
              Trusted Across the Mediterranean
            </h2>
            <p className="text-base text-secondary mt-1">
              Read authentic accounts from discerning travelers exploring Albania with our fleet and guides.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-surface-container-lowest px-5 py-3 rounded-2xl shadow-sm shrink-0">
            <div className="flex flex-col">
              <div className="flex items-center gap-0.5 text-tertiary-container">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="text-xs font-semibold text-secondary mt-0.5 tabular-nums">
                Based on 1,420+ voyages
              </span>
            </div>
            <div className="h-8 w-px bg-outline-variant" />
            <span className="font-serif-display text-[24px] text-on-surface font-bold tabular-nums">4.9 / 5</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-tertiary-container">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-[16px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-secondary font-medium">{review.date}</span>
                </div>
                <p className="text-sm text-on-surface leading-relaxed italic">{review.quote}</p>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-3 border-t border-outline-variant/20">
                <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center font-bold text-primary-container text-sm shrink-0">
                  {review.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-on-surface">{review.author}</h4>
                  <p className="text-xs text-secondary">{review.originAndService}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST & VALUE PROPOSITIONS BAR */}
      <section className="w-full bg-surface-container-high py-10">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[24px]">verified_user</span>
              </div>
              <div>
                <h4 className="text-sm text-on-surface font-bold">Fully Insured Fleet</h4>
                <p className="text-xs text-secondary">Zero-deductible CDW available</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[24px]">headset_mic</span>
              </div>
              <div>
                <h4 className="text-sm text-on-surface font-bold">24/7 Concierge</h4>
                <p className="text-xs text-secondary">Direct WhatsApp emergency desk</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[24px]">loyalty</span>
              </div>
              <div>
                <h4 className="text-sm text-on-surface font-bold">No Hidden Fees</h4>
                <p className="text-xs text-secondary">Transparent coastal pricing ({CURRENCY_META[currency].symbol})</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[24px]">published_with_changes</span>
              </div>
              <div>
                <h4 className="text-sm text-on-surface font-bold">Flexible Guarantee</h4>
                <p className="text-xs text-secondary">Free cancellation up to 48 hours</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
