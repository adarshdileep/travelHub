import React, { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { VEHICLES, formatPrice } from '../data/albaData';
import { CurrencyCode, RouteId, ServiceMode, Vehicle } from '../types';

interface VehiclePageProps {
  currency: CurrencyCode;
  initialHub?: string;
  initialCategory?: string;
  wishlistVehicleIds: string[];
  onToggleWishlist: (vehicleId: string) => void;
  onReserveVehicle: (
    vehicle: Vehicle,
    options: { station: string; pickupDate: string; returnDate: string; serviceMode: ServiceMode; days: number }
  ) => void;
  onNavigate: (route: RouteId) => void;
}

const ALL_CATEGORIES: Vehicle['category'][] = [
  'Compact SUV',
  'Heavy Duty 4x4',
  'Luxury Sedan',
  'Executive Minivans',
  'Compact Hatchback',
];

export const VehiclePage: React.FC<VehiclePageProps> = ({
  currency,
  initialHub = 'tia',
  initialCategory,
  wishlistVehicleIds,
  onToggleWishlist,
  onReserveVehicle,
  onNavigate,
}) => {
  const [serviceMode, setServiceMode] = useState<ServiceMode>('self-drive');
  const [station, setStation] = useState(initialHub);
  const [pickupDate, setPickupDate] = useState('2025-06-12');
  const [returnDate, setReturnDate] = useState('2025-06-19');

  const [selectedCategories, setSelectedCategories] = useState<Vehicle['category'][]>(
    initialCategory && ALL_CATEGORIES.includes(initialCategory as Vehicle['category'])
      ? [initialCategory as Vehicle['category']]
      : ALL_CATEGORIES
  );
  const [maxDailyRate, setMaxDailyRate] = useState<number>(180);
  const [transmission, setTransmission] = useState<'all' | 'Automatic'>('all');
  const [fuelType, setFuelType] = useState<'all' | Vehicle['fuelType']>('all');
  const [sortBy, setSortBy] = useState<'curated' | 'low-high' | 'high-low' | 'seats'>('curated');
  const [guarantees, setGuarantees] = useState({
    zeroExcess: true,
    freeCancel: true,
    unlimitedKm: true,
  });

  const rentalDays = useMemo(() => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 7;
  }, [pickupDate, returnDate]);

  const chauffeurSurcharge = serviceMode === 'chauffeur' ? 45 : 0;

  const filteredVehicles = useMemo(() => {
    const list = VEHICLES.filter((v) => {
      if (!selectedCategories.includes(v.category)) return false;
      if (maxDailyRate < 180 && v.dailyRateEur > maxDailyRate) return false;
      if (transmission === 'Automatic' && v.transmission !== 'Automatic') return false;
      if (fuelType !== 'all' && v.fuelType !== fuelType) return false;
      if (!v.stationHubs.includes(station)) return false;
      return true;
    });

    if (sortBy === 'low-high') {
      return [...list].sort((a, b) => a.dailyRateEur - b.dailyRateEur);
    }
    if (sortBy === 'high-low') {
      return [...list].sort((a, b) => b.dailyRateEur - a.dailyRateEur);
    }
    if (sortBy === 'seats') {
      return [...list].sort((a, b) => b.seats - a.seats);
    }
    return list;
  }, [selectedCategories, maxDailyRate, transmission, fuelType, station, sortBy]);

  const toggleCategory = (cat: Vehicle['category']) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const resetFilters = () => {
    setSelectedCategories(ALL_CATEGORIES);
    setMaxDailyRate(180);
    setTransmission('all');
    setFuelType('all');
    setStation('tia');
    setGuarantees({ zeroExcess: true, freeCancel: true, unlimitedKm: true });
  };

  const getBadgeClasses = (style: Vehicle['badgeStyle']) => {
    switch (style) {
      case 'primary':
        return 'bg-primary-container text-on-primary';
      case 'tertiary':
        return 'bg-tertiary-container text-on-tertiary';
      case 'fixed':
        return 'bg-primary-fixed text-on-primary-fixed-variant';
      case 'secondary':
        return 'bg-secondary-container text-on-secondary-container';
      default:
        return 'bg-surface-container-high text-on-surface';
    }
  };

  const categoryCounts: Record<Vehicle['category'], number> = {
    'Compact SUV': 2,
    'Heavy Duty 4x4': 1,
    'Luxury Sedan': 1,
    'Executive Minivans': 1,
    'Compact Hatchback': 1,
  };

  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 right-1/4 w-[600px] h-[600px] bg-primary-fixed/30 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-48 -left-20 w-[450px] h-[450px] bg-tertiary-fixed-dim/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 pt-8 pb-16">
          {/* Breadcrumb & Editorial Header */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-secondary tracking-wide mb-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-primary-container transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
            <span className="text-primary-container font-semibold">Vehicle</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-md bg-surface-container-high text-primary-container text-[11px] uppercase tracking-wider font-semibold">
                <span className="material-symbols-outlined text-[16px]">car_rental</span>
                <span>Albanian Riviera &amp; Alpine Fleet 2025</span>
              </div>
              <h1 className="font-serif-display text-[36px] sm:text-[46px] lg:text-[52px] text-on-surface font-semibold tracking-tight leading-tight [text-wrap:balance]">
                Bespoke Mobility in Albania &amp; Beyond
              </h1>
              <p className="text-base text-secondary max-w-2xl mt-1 leading-relaxed">
                Explore at your own pace with our fleet of pristine, fully insured vehicles. From agile coastal compact crossovers to rugged Alpine 4WDs and executive chauffeur transfers.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end items-center pb-1">
              <div className="flex items-center gap-3 bg-surface-container-lowest px-4 py-3 rounded-xl shadow-[0_2px_4px_rgba(22,78,67,0.04)]">
                <div className="w-10 h-10 rounded-full bg-primary-fixed/40 flex items-center justify-center text-primary-container shrink-0">
                  <span className="material-symbols-outlined text-[22px]">verified_user</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-on-surface font-bold leading-tight">
                    {formatPrice(0, currency)} Excess Coverage
                  </span>
                  <span className="text-xs text-secondary">Zero hidden deposits on road</span>
                </div>
              </div>
            </div>
          </div>

          {/* Search & Reservation Console Widget */}
          <div className="w-full bg-surface-container-lowest rounded-2xl shadow-[0_8px_24px_rgba(37,43,41,0.06)] p-4 lg:p-6 mb-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-outline-variant/25">
              <div className="inline-flex p-1 bg-surface-container rounded-full w-fit" role="group">
                <button
                  type="button"
                  onClick={() => setServiceMode('self-drive')}
                  className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    serviceMode === 'self-drive'
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-secondary hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">airline_seat_recline_normal</span>
                  <span>Self-Drive Freedom</span>
                </button>
                <button
                  type="button"
                  onClick={() => setServiceMode('chauffeur')}
                  className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    serviceMode === 'chauffeur'
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-secondary hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">badge</span>
                  <span>Dedicated Local Chauffeur</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                      serviceMode === 'chauffeur'
                        ? 'bg-surface-container-lowest/20 text-primary-fixed'
                        : 'bg-tertiary-fixed-dim/40 text-on-tertiary-fixed'
                    }`}
                  >
                    +{formatPrice(45, currency)}/d
                  </span>
                </button>
              </div>

              <div className="hidden md:flex items-center gap-3 text-secondary text-xs font-medium">
                <span>Free 48-Hour Cancellations</span>
                <span className="text-outline-variant">·</span>
                <span>Instant Voucher Delivery</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-4 bg-surface-container-low/70 rounded-xl p-3 flex flex-col justify-center hover:bg-surface-container-low transition-colors">
                <label className="text-[11px] text-secondary uppercase tracking-wider font-bold flex items-center gap-1 mb-1">
                  <span className="material-symbols-outlined text-[14px] text-primary-container">location_on</span>
                  <span>Pick-up &amp; Return Station</span>
                </label>
                <select
                  value={station}
                  onChange={(e) => setStation(e.target.value)}
                  className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none cursor-pointer w-full"
                >
                  <option value="tia">Tirana International Airport (TIA)</option>
                  <option value="sarande">Sarandë Port Promenade &amp; Marina</option>
                  <option value="tirana-dt">Tirana Downtown (Murat Toptani Lounge)</option>
                  <option value="vlore">Vlorë Marina Bay Resort Hub</option>
                </select>
              </div>

              <div className="lg:col-span-3 bg-surface-container-low/70 rounded-xl p-3 flex flex-col justify-center hover:bg-surface-container-low transition-colors">
                <label className="text-[11px] text-secondary uppercase tracking-wider font-bold flex items-center gap-1 mb-1">
                  <span className="material-symbols-outlined text-[14px] text-primary-container">event</span>
                  <span>Pick-up Date &amp; Time</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                  />
                  <span className="text-secondary text-xs font-medium tabular-nums">10:00</span>
                </div>
              </div>

              <div className="lg:col-span-3 bg-surface-container-low/70 rounded-xl p-3 flex flex-col justify-center hover:bg-surface-container-low transition-colors">
                <label className="text-[11px] text-secondary uppercase tracking-wider font-bold flex items-center gap-1 mb-1">
                  <span className="material-symbols-outlined text-[14px] text-primary-container">event_repeat</span>
                  <span>Return Date &amp; Time</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="bg-transparent text-sm text-on-surface font-semibold focus:outline-none w-full cursor-pointer"
                  />
                  <span className="text-secondary text-xs font-medium tabular-nums">18:00</span>
                </div>
              </div>

              <div className="lg:col-span-2 flex items-center">
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('fleet-grid-results')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full h-[58px] bg-primary-container hover:bg-primary text-on-primary rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(22,78,67,0.15)] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">search</span>
                  <span>{rentalDays} Days</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Layout: Sidebar & Vehicle Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="fleet-grid-results">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-3 bg-surface-container-lowest rounded-2xl p-6 shadow-[0_2px_4px_rgba(22,78,67,0.04)] lg:sticky lg:top-28 space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-outline-variant/25">
                <h2 className="font-serif-display text-[20px] text-on-surface font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-primary-container">tune</span>
                  <span>Refine Fleet</span>
                </h2>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs text-primary-container hover:underline font-semibold cursor-pointer"
                >
                  Reset All
                </button>
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <span className="text-[11px] uppercase tracking-wider text-secondary font-bold block">
                  Vehicle Category
                </span>
                <div className="space-y-1">
                  {ALL_CATEGORIES.map((cat) => (
                    <label
                      key={cat}
                      className="flex items-center justify-between cursor-pointer p-1.5 rounded-lg hover:bg-surface-container-low transition-colors"
                    >
                      <span className="flex items-center gap-2 text-xs text-on-surface font-medium">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat)}
                          onChange={() => toggleCategory(cat)}
                          className="w-4 h-4 rounded accent-primary-container cursor-pointer"
                        />
                        <span>{cat}</span>
                      </span>
                      <span className="text-xs text-secondary font-semibold tabular-nums">
                        {categoryCounts[cat]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Slider */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider text-secondary font-bold">
                    Max Daily Rate
                  </span>
                  <span className="text-sm font-bold text-primary-container tabular-nums">
                    {maxDailyRate >= 180 ? `${formatPrice(180, currency)}+/day` : `${formatPrice(maxDailyRate, currency)}/day`}
                  </span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={180}
                  step={5}
                  value={maxDailyRate}
                  onChange={(e) => setMaxDailyRate(Number(e.target.value))}
                  aria-label="Maximum daily rate"
                  className="w-full accent-primary-container cursor-pointer h-2 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-secondary tabular-nums">
                  <span>{formatPrice(30, currency)}</span>
                  <span>{formatPrice(105, currency)}</span>
                  <span>{formatPrice(180, currency)}+</span>
                </div>
              </div>

              {/* Transmission */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] uppercase tracking-wider text-secondary font-bold block">
                  Transmission
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTransmission('all')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      transmission === 'all'
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container-low text-secondary hover:bg-surface-container'
                    }`}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => setTransmission('Automatic')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      transmission === 'Automatic'
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container-low text-secondary hover:bg-surface-container'
                    }`}
                  >
                    Automatic
                  </button>
                </div>
              </div>

              {/* Fuel Dynamics */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] uppercase tracking-wider text-secondary font-bold block">
                  Fuel Dynamics
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'Hybrid', 'Turbo Diesel', 'Petrol'] as const).map((fuel) => (
                    <button
                      key={fuel}
                      type="button"
                      onClick={() => setFuelType(fuel)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        fuelType === fuel
                          ? 'bg-primary-container text-on-primary shadow-sm'
                          : 'bg-surface-container-low text-secondary hover:text-on-surface'
                      }`}
                    >
                      {fuel === 'all' ? 'All Types' : fuel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Included Perks */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] uppercase tracking-wider text-secondary font-bold block">
                  Included Alba Guarantees
                </span>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-on-surface">
                    <input
                      type="checkbox"
                      checked={guarantees.zeroExcess}
                      onChange={(e) => setGuarantees((g) => ({ ...g, zeroExcess: e.target.checked }))}
                      className="w-4 h-4 rounded accent-primary-container"
                    />
                    <span>Zero Excess Comprehensive</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-on-surface">
                    <input
                      type="checkbox"
                      checked={guarantees.freeCancel}
                      onChange={(e) => setGuarantees((g) => ({ ...g, freeCancel: e.target.checked }))}
                      className="w-4 h-4 rounded accent-primary-container"
                    />
                    <span>Free 48h Cancellation</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-on-surface">
                    <input
                      type="checkbox"
                      checked={guarantees.unlimitedKm}
                      onChange={(e) => setGuarantees((g) => ({ ...g, unlimitedKm: e.target.checked }))}
                      className="w-4 h-4 rounded accent-primary-container"
                    />
                    <span>Unlimited Kilometres</span>
                  </label>
                </div>
              </div>

              {/* Concierge Tip Card */}
              <div className="p-4 rounded-xl bg-surface-container-high/60 flex items-start gap-3">
                <span className="material-symbols-outlined text-[20px] text-tertiary-container mt-0.5 shrink-0">
                  help_center
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-on-surface">Coastal or Alpine Pass?</span>
                  <p className="text-xs text-secondary mt-0.5 leading-relaxed">
                    Navigating Theth or Valbona requires low-range 4WD. Our Prado is certified for mountain gravel tracks.
                  </p>
                </div>
              </div>
            </aside>

            {/* Vehicle Grid Section */}
            <div className="lg:col-span-9 flex flex-col gap-6">
              {/* Results Count & Sort Ribbon */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface-container-lowest px-5 py-3.5 rounded-xl shadow-[0_2px_4px_rgba(22,78,67,0.03)]">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-bold text-on-surface tabular-nums">
                    {filteredVehicles.length} {filteredVehicles.length === 1 ? 'Vehicle' : 'Vehicles'} Available
                  </span>
                  <span className="text-outline-variant">·</span>
                  <span className="text-xs text-secondary font-medium">
                    {serviceMode === 'chauffeur' ? 'With Dedicated Chauffeur' : 'Self-Drive'} · {rentalDays}-day trip
                  </span>
                </div>
                <div className="flex items-center gap-2 text-secondary">
                  <span className="text-xs">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="bg-transparent text-xs font-semibold text-primary-container focus:outline-none cursor-pointer"
                  >
                    <option value="curated">Curated Recommendation</option>
                    <option value="low-high">Daily Rate: Low to High</option>
                    <option value="high-low">Daily Rate: High to Low</option>
                    <option value="seats">Capacity / Seating</option>
                  </select>
                </div>
              </div>

              {/* Cards Grid */}
              {filteredVehicles.length === 0 ? (
                <div className="bg-surface-container-lowest rounded-2xl p-12 text-center shadow-sm">
                  <span className="material-symbols-outlined text-[40px] text-primary-container mb-2">
                    directions_car
                  </span>
                  <h3 className="font-serif-display text-[22px] text-on-surface font-semibold">
                    No vehicles match those exact filters
                  </h3>
                  <p className="text-sm text-secondary mt-2 max-w-md mx-auto">
                    Try expanding your daily rate ceiling or clearing category filters to see our full Riviera and Alpine fleet.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-sm font-semibold cursor-pointer"
                  >
                    Reset Fleet Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {filteredVehicles.map((vehicle) => {
                    const isSaved = wishlistVehicleIds.includes(vehicle.id);
                    const effectiveDaily = vehicle.dailyRateEur + chauffeurSurcharge;
                    return (
                      <article
                        key={vehicle.id}
                        className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_2px_4px_rgba(22,78,67,0.03)] hover:shadow-[0_16px_36px_rgba(37,43,41,0.08)] transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative w-full h-60 overflow-hidden bg-surface-container">
                            <ResilientImage
                              src={vehicle.imageUrl}
                              alt={vehicle.imageAlt}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              fallbackLabel={vehicle.name}
                              fallbackIcon="directions_car"
                            />
                            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                              <span className="text-[11px] bg-surface-container-lowest/92 backdrop-blur-md text-primary-container px-2.5 py-1 rounded-md font-bold shadow-sm">
                                {vehicle.category}
                              </span>
                              <span
                                className={`text-[11px] px-2.5 py-1 rounded-md font-bold shadow-sm ${getBadgeClasses(
                                  vehicle.badgeStyle
                                )}`}
                              >
                                {vehicle.badgeSecondary}
                              </span>
                            </div>
                            <button
                              type="button"
                              aria-label={`Save ${vehicle.name} to Wishlist`}
                              onClick={() => onToggleWishlist(vehicle.id)}
                              className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center transition-colors shadow-sm cursor-pointer ${
                                isSaved ? 'text-rose-600' : 'text-secondary hover:text-rose-600'
                              }`}
                            >
                              <span
                                className="material-symbols-outlined text-[19px]"
                                style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                              >
                                favorite
                              </span>
                            </button>
                          </div>

                          <div className="p-5 space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-[11px] uppercase tracking-wider text-secondary font-semibold">
                                  {vehicle.subtitle}
                                </span>
                                <h3 className="font-serif-display text-[20px] text-on-surface font-semibold group-hover:text-primary-container transition-colors">
                                  {vehicle.name}
                                </h3>
                              </div>
                              <div className="text-right flex flex-col items-end shrink-0">
                                <div className="flex items-baseline gap-1">
                                  <span className="font-serif-display text-[24px] font-bold text-primary-container tabular-nums">
                                    {formatPrice(effectiveDaily, currency)}
                                  </span>
                                  <span className="text-[11px] text-secondary">/ day</span>
                                </div>
                                <span className="text-[10px] text-tertiary-container font-semibold uppercase">
                                  {serviceMode === 'chauffeur' ? 'Incl. VIP Chauffeur' : vehicle.rateNote}
                                </span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 pt-1">
                              {vehicle.specs.map((spec) => (
                                <div
                                  key={spec.label}
                                  className="flex items-center gap-1.5 text-on-surface-variant text-xs font-medium bg-surface-container-low px-2.5 py-2 rounded-lg"
                                >
                                  <span className="material-symbols-outlined text-[16px] text-primary-container shrink-0">
                                    {spec.icon}
                                  </span>
                                  <span className="truncate">{spec.label}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="p-5 pt-0 flex items-center justify-between gap-3 mt-2">
                          <div className="flex items-center gap-1.5 text-primary-container text-xs font-semibold">
                            <span className="material-symbols-outlined text-[16px] shrink-0">
                              {vehicle.assuranceIcon}
                            </span>
                            <span className="truncate">{vehicle.assuranceText}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onReserveVehicle(vehicle, {
                                station,
                                pickupDate,
                                returnDate,
                                serviceMode,
                                days: rentalDays,
                              })
                            }
                            className="px-5 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary text-xs font-semibold transition-all shadow-sm hover:scale-[1.02] cursor-pointer whitespace-nowrap shrink-0"
                          >
                            Reserve Vehicle
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Fleet Assurance Bar */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 p-5 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-[20px]">cleaning_services</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Pristine Fleet Hygiene</h4>
                    <p className="text-xs text-secondary">Hospitality-grade detailing before every rental.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-[20px]">support_agent</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">24/7 Coastline Roadside</h4>
                    <p className="text-xs text-secondary">Instant vehicle swap or mechanic assistance.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-[20px]">credit_card_off</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Zero Deposit Option</h4>
                    <p className="text-xs text-secondary">Debit card acceptance with our verified zero excess.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Promotional Conversion Banner */}
          <section className="mt-16 w-full rounded-3xl bg-primary-container text-on-primary overflow-hidden relative shadow-[0_16px_36px_rgba(22,78,67,0.18)]">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-tertiary-container/30 blur-3xl pointer-events-none" />

            <div className="relative z-10 px-6 lg:px-10 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface-container-lowest/15 backdrop-blur-md text-primary-fixed text-[11px] uppercase tracking-widest font-bold">
                  <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                  <span>Seamless Riviera Synergy</span>
                </span>
                <h2 className="font-serif-display text-[30px] lg:text-[38px] text-on-primary font-semibold tracking-tight leading-tight">
                  Looking to Combine Vehicle with Handpicked Villas or Group Itineraries?
                </h2>
                <p className="text-base text-on-primary-container max-w-2xl leading-relaxed">
                  Bundle &amp; Save 25% with our Group Holiday Packages or Plan Your Custom Trip with dedicated concierge access, private chartered skiffs, and beachfront estates.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center items-stretch lg:items-end">
                <button
                  type="button"
                  onClick={() => onNavigate('package')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container-lowest text-primary-container hover:bg-surface transition-all text-sm font-bold shadow-md cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]">card_giftcard</span>
                  <span>Explore Packages</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-fixed/20 hover:bg-primary-fixed/30 text-on-primary border border-primary-fixed/30 backdrop-blur-md transition-all text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]">edit_calendar</span>
                  <span>Plan Your Trip</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
