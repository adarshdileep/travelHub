import React, { useState } from 'react';
import { ResilientImage } from './ResilientImage';
import { PACKAGES, VEHICLES, formatPrice } from '../data/albaData';
import { BookingRecord, CurrencyCode, RouteId, ServiceMode, TravelPackage, Vehicle } from '../types';

interface PackageDetailModalProps {
  pkg: TravelPackage;
  currency: CurrencyCode;
  onClose: () => void;
  onReserve: (pkg: TravelPackage) => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  pkg,
  currency,
  onClose,
  onReserve,
}) => {
  const seatsLeft = Math.max(0, pkg.maxGuests - pkg.bookedSeats);
  const pct = Math.round((pkg.bookedSeats / pkg.maxGuests) * 100);

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-60 w-full">
          <ResilientImage
            src={pkg.imageUrl}
            alt={pkg.imageAlt}
            className="w-full h-full object-cover"
            fallbackLabel={pkg.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-lowest/90 text-on-surface flex items-center justify-center hover:bg-surface-container-lowest cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-on-primary">
            <span className="text-[11px] uppercase tracking-widest text-primary-fixed font-bold">
              {pkg.kicker} · {pkg.durationLabel}
            </span>
            <h3 className="font-serif-display text-[26px] sm:text-[30px] font-semibold leading-tight mt-0.5">
              {pkg.title}
            </h3>
            <p className="text-xs text-surface-container-low mt-1">{pkg.routeSummary}</p>
          </div>
        </div>

        <div className="p-6 space-y-6 max-h-[65vh] overflow-y-auto">
          <p className="text-sm text-secondary leading-relaxed">{pkg.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pkg.inclusions.map((inc) => (
              <div key={inc.label} className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-container-low text-xs font-medium text-on-surface">
                <span className="material-symbols-outlined text-[18px] text-primary-container shrink-0">
                  {inc.icon}
                </span>
                <span>{inc.label}</span>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-serif-display text-[20px] text-on-surface font-semibold mb-3">
              Day-by-Day Route Dossier
            </h4>
            <div className="space-y-2.5">
              {pkg.itinerary.map((day) => (
                <div key={day.day} className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-container-low">
                  <span className="text-xs font-bold text-primary-container bg-surface-container-lowest px-2.5 py-1 rounded shrink-0 tabular-nums">
                    {day.day}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-on-surface">{day.title}</p>
                    <p className="text-xs text-secondary mt-0.5 leading-relaxed">{day.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <span className="text-tertiary-container">Live Departure Seat Availability</span>
              <span className="text-on-surface tabular-nums">
                {seatsLeft} of {pkg.maxGuests} seats remaining ({pct}% booked)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-container to-tertiary-container rounded-full"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="p-5 bg-surface-container-low border-t border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs text-secondary block">All-inclusive bundle</span>
            <span className="font-serif-display text-[26px] text-primary font-bold tabular-nums">
              {formatPrice(pkg.priceEur, currency)}{' '}
              <span className="font-sans text-xs text-secondary font-normal">/ person</span>
            </span>
          </div>
          <button
            type="button"
            disabled={seatsLeft === 0}
            onClick={() => onReserve(pkg)}
            className="px-7 py-3 rounded-full bg-primary-container hover:bg-primary disabled:opacity-50 text-on-primary text-sm font-semibold shadow-sm cursor-pointer"
          >
            {seatsLeft === 0 ? 'Departure Full' : 'Reserve Seat Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

interface PackageReserveModalProps {
  pkg: TravelPackage;
  currency: CurrencyCode;
  onClose: () => void;
  onConfirm: (pkgId: string, seats: number, booking: BookingRecord) => void;
}

export const PackageReserveModal: React.FC<PackageReserveModalProps> = ({
  pkg,
  currency,
  onClose,
  onConfirm,
}) => {
  const maxAvailable = Math.max(1, pkg.maxGuests - pkg.bookedSeats);
  const [seats, setSeats] = useState(1);
  const [roomOption, setRoomOption] = useState<'twin' | 'private'>('twin');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const roomUpgradeEur = roomOption === 'private' ? 110 * seats : 0;
  const totalEur = pkg.priceEur * seats + roomUpgradeEur;
  const depositEur = Math.round(totalEur * 0.2);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.includes('@')) {
      setError('Please provide your full name and a valid email address.');
      return;
    }
    setError(null);
    const ref = `ALBA-GRP-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(ref);
    onConfirm(pkg.id, seats, {
      id: ref,
      type: 'package',
      title: pkg.title,
      subtitle: `${roomOption === 'twin' ? 'Matched Twin Sharing' : 'Private En-Suite Upgrade'} · ${pkg.durationLabel}`,
      dates: `Season 2025 (${pkg.travelMonth.toUpperCase()})`,
      guestsOrDays: `${seats} ${seats === 1 ? 'Seat' : 'Seats'}`,
      totalEur,
      depositEur,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      referenceCode: ref,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl p-6 space-y-5 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-primary-container font-bold">
              Escrowed Group Seat Hold
            </span>
            <h3 className="font-serif-display text-[22px] text-on-surface font-semibold mt-0.5">
              {pkg.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation modal"
            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-secondary hover:text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {confirmedRef ? (
          <div className="p-5 rounded-xl bg-surface-container-low space-y-3">
            <div className="flex items-center gap-2 text-primary-container font-bold text-sm">
              <span className="material-symbols-outlined text-[22px]">verified</span>
              <span>Seat Reserved · Ref {confirmedRef}</span>
            </div>
            <p className="text-xs text-secondary leading-relaxed">
              {seats} {seats === 1 ? 'seat' : 'seats'} held for <strong className="text-on-surface">{guestName}</strong>. Your 20% refundable escrow deposit ({formatPrice(depositEur, currency)}) schedule and boarding voucher have been sent to {guestEmail}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-semibold">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface-container-low">
              <div>
                <p className="text-xs font-semibold text-on-surface">Number of Seats</p>
                <p className="text-[11px] text-secondary tabular-nums">{maxAvailable} available on this departure</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSeats((s) => Math.max(1, s - 1))}
                  className="w-8 h-8 rounded-full bg-surface-container-lowest font-bold text-on-surface shadow-xs cursor-pointer"
                >
                  -
                </button>
                <span className="text-sm font-bold tabular-nums w-5 text-center">{seats}</span>
                <button
                  type="button"
                  onClick={() => setSeats((s) => Math.min(maxAvailable, s + 1))}
                  className="w-8 h-8 rounded-full bg-surface-container-lowest font-bold text-on-surface shadow-xs cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-on-surface block">Room Preference</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRoomOption('twin')}
                  className={`p-3 rounded-xl text-left border cursor-pointer transition-all ${
                    roomOption === 'twin'
                      ? 'bg-surface-container border-primary-container'
                      : 'bg-surface-container-low border-transparent'
                  }`}
                >
                  <p className="text-xs font-semibold text-on-surface">Matched Twin Sharing</p>
                  <p className="text-[11px] text-primary-container font-semibold mt-0.5">
                    {formatPrice(0, currency)} Single Supplement
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setRoomOption('private')}
                  className={`p-3 rounded-xl text-left border cursor-pointer transition-all ${
                    roomOption === 'private'
                      ? 'bg-surface-container border-primary-container'
                      : 'bg-surface-container-low border-transparent'
                  }`}
                >
                  <p className="text-xs font-semibold text-on-surface">Private En-Suite Upgrade</p>
                  <p className="text-[11px] text-secondary font-semibold mt-0.5 tabular-nums">
                    +{formatPrice(110, currency)} / guest
                  </p>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Full Name *"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address *"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface focus:outline-none"
              />
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low space-y-1.5 text-xs">
              <div className="flex justify-between text-secondary">
                <span>All-inclusive bundle total</span>
                <span className="font-bold text-on-surface tabular-nums">{formatPrice(totalEur, currency)}</span>
              </div>
              <div className="flex justify-between text-primary-container font-semibold">
                <span>20% Refundable Escrow Hold Today</span>
                <span className="tabular-nums">{formatPrice(depositEur, currency)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold shadow-md cursor-pointer"
            >
              Confirm Escrowed Seat Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface VehicleReserveModalProps {
  vehicle: Vehicle;
  options: { station: string; pickupDate: string; returnDate: string; serviceMode: ServiceMode; days: number };
  currency: CurrencyCode;
  onClose: () => void;
  onConfirm: (booking: BookingRecord) => void;
}

export const VehicleReserveModal: React.FC<VehicleReserveModalProps> = ({
  vehicle,
  options,
  currency,
  onClose,
  onConfirm,
}) => {
  const [serviceMode, setServiceMode] = useState<ServiceMode>(options.serviceMode);
  const [addons, setAddons] = useState({
    greenCard: false,
    roofRack: false,
    childSeat: false,
  });
  const [driverName, setDriverName] = useState('');
  const [driverEmail, setDriverEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const stationLabels: Record<string, string> = {
    tia: 'Tirana International Airport (TIA)',
    sarande: 'Sarandë Port Promenade & Marina',
    'tirana-dt': 'Tirana Downtown Lounge',
    vlore: 'Vlorë Marina Bay Resort Hub',
  };

  const dailyEur = vehicle.dailyRateEur + (serviceMode === 'chauffeur' ? 45 : 0);
  const addonsEur = (addons.greenCard ? 35 : 0) + (addons.roofRack ? 40 : 0) + (addons.childSeat ? 20 : 0);
  const totalEur = dailyEur * options.days + addonsEur;
  const depositEur = Math.round(totalEur * 0.2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!driverName.trim() || !driverEmail.includes('@')) {
      setError('Please enter driver/lead guest name and a valid email address.');
      return;
    }
    setError(null);
    const ref = `ALBA-FLT-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(ref);
    onConfirm({
      id: ref,
      type: 'vehicle',
      title: vehicle.name,
      subtitle: `${serviceMode === 'chauffeur' ? 'Dedicated Local Chauffeur' : 'Self-Drive (€0 Excess)'} · ${stationLabels[options.station] || options.station}`,
      dates: `${options.pickupDate} → ${options.returnDate}`,
      guestsOrDays: `${options.days} Days`,
      totalEur,
      depositEur,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      referenceCode: ref,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl p-6 space-y-5 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-primary-container font-bold">
              Instant Fleet Reservation
            </span>
            <h3 className="font-serif-display text-[22px] text-on-surface font-semibold mt-0.5">
              {vehicle.name}
            </h3>
            <p className="text-xs text-secondary mt-0.5">
              {stationLabels[options.station] || options.station} · {options.pickupDate} to {options.returnDate} ({options.days}d)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle modal"
            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-secondary hover:text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {confirmedRef ? (
          <div className="p-5 rounded-xl bg-surface-container-low space-y-3">
            <div className="flex items-center gap-2 text-primary-container font-bold text-sm">
              <span className="material-symbols-outlined text-[22px]">verified</span>
              <span>Vehicle Reserved · Ref {confirmedRef}</span>
            </div>
            <p className="text-xs text-secondary leading-relaxed">
              Your <strong className="text-on-surface">{vehicle.name}</strong> is locked for {driverName} at {stationLabels[options.station]}. Keyless handover &amp; escrow voucher sent to {driverEmail}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-semibold">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setServiceMode('self-drive')}
                className={`p-3 rounded-xl text-left border cursor-pointer ${
                  serviceMode === 'self-drive'
                    ? 'bg-surface-container border-primary-container'
                    : 'bg-surface-container-low border-transparent'
                }`}
              >
                <p className="text-xs font-semibold text-on-surface">Self-Drive</p>
                <p className="text-[11px] text-secondary tabular-nums">
                  {formatPrice(vehicle.dailyRateEur, currency)} / day
                </p>
              </button>
              <button
                type="button"
                onClick={() => setServiceMode('chauffeur')}
                className={`p-3 rounded-xl text-left border cursor-pointer ${
                  serviceMode === 'chauffeur'
                    ? 'bg-surface-container border-primary-container'
                    : 'bg-surface-container-low border-transparent'
                }`}
              >
                <p className="text-xs font-semibold text-on-surface">Local Chauffeur</p>
                <p className="text-[11px] text-secondary tabular-nums">
                  {formatPrice(vehicle.dailyRateEur + 45, currency)} / day
                </p>
              </button>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-on-surface block">Optional Expedition Add-Ons</span>
              <label className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low text-xs cursor-pointer">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={addons.greenCard}
                    onChange={(e) => setAddons((a) => ({ ...a, greenCard: e.target.checked }))}
                    className="accent-primary-container"
                  />
                  <span>Cross-Border Green Card (Montenegro / Greece)</span>
                </span>
                <span className="font-semibold tabular-nums">+{formatPrice(35, currency)}</span>
              </label>
              <label className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low text-xs cursor-pointer">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={addons.roofRack}
                    onChange={(e) => setAddons((a) => ({ ...a, roofRack: e.target.checked }))}
                    className="accent-primary-container"
                  />
                  <span>Alpine Roof Cargo Box (450L)</span>
                </span>
                <span className="font-semibold tabular-nums">+{formatPrice(40, currency)}</span>
              </label>
              <label className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low text-xs cursor-pointer">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={addons.childSeat}
                    onChange={(e) => setAddons((a) => ({ ...a, childSeat: e.target.checked }))}
                    className="accent-primary-container"
                  />
                  <span>ISOFIX Child Safety Seat</span>
                </span>
                <span className="font-semibold tabular-nums">+{formatPrice(20, currency)}</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Primary Driver Name *"
                value={driverName}
                onChange={(e) => setDriverName(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email for Voucher *"
                value={driverEmail}
                onChange={(e) => setDriverEmail(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface focus:outline-none"
              />
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low space-y-1.5 text-xs">
              <div className="flex justify-between text-secondary">
                <span>
                  {options.days} days × {formatPrice(dailyEur, currency)} + add-ons
                </span>
                <span className="font-bold text-on-surface tabular-nums">{formatPrice(totalEur, currency)}</span>
              </div>
              <div className="flex justify-between text-primary-container font-semibold">
                <span>20% Escrowed Hold (€0 Excess Included)</span>
                <span className="tabular-nums">{formatPrice(depositEur, currency)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold shadow-md cursor-pointer"
            >
              Confirm Vehicle Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface AccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  wishlistVehicleIds: string[];
  wishlistPackageIds: string[];
  bookings: BookingRecord[];
  onNavigate: (route: RouteId) => void;
  onRemoveVehicleWish: (id: string) => void;
  onRemovePackageWish: (id: string) => void;
}

export const AccountDrawer: React.FC<AccountDrawerProps> = ({
  isOpen,
  onClose,
  currency,
  wishlistVehicleIds,
  wishlistPackageIds,
  bookings,
  onNavigate,
  onRemoveVehicleWish,
  onRemovePackageWish,
}) => {
  if (!isOpen) return null;

  const savedVehicles = VEHICLES.filter((v) => wishlistVehicleIds.includes(v.id));
  const savedPackages = PACKAGES.filter((p) => wishlistPackageIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-xs flex justify-end" onClick={onClose}>
      <div
        className="bg-surface-container-lowest w-full max-w-md h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-primary-container font-bold">
                Traveler Portfolio
              </span>
              <h3 className="font-serif-display text-[24px] text-on-surface font-semibold">
                Saved &amp; Confirmed Trips
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-secondary hover:text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          {/* Bookings */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-secondary">
              Active Reservations &amp; Dossiers ({bookings.length})
            </h4>
            {bookings.length === 0 ? (
              <div className="p-4 rounded-xl bg-surface-container-low text-xs text-secondary">
                No reservations placed yet. Reserve a vehicle, package seat, or submit a bespoke trip dossier to track it here.
              </div>
            ) : (
              bookings.map((b) => (
                <div key={b.id} className="p-4 rounded-xl bg-surface-container-low space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-primary-container uppercase">{b.referenceCode}</span>
                    <span className="text-[11px] text-secondary">{b.createdAt}</span>
                  </div>
                  <p className="text-sm font-semibold text-on-surface">{b.title}</p>
                  <p className="text-xs text-secondary">{b.subtitle}</p>
                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="text-on-surface-variant">{b.guestsOrDays}</span>
                    <span className="font-bold text-primary tabular-nums">{formatPrice(b.totalEur, currency)}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Saved Packages */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-secondary">
              Saved Holiday Packages ({savedPackages.length})
            </h4>
            {savedPackages.length === 0 ? (
              <p className="text-xs text-secondary">Tap the heart icon on any package to save it here.</p>
            ) : (
              savedPackages.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface-container-low">
                  <div>
                    <p className="text-xs font-semibold text-on-surface">{p.title}</p>
                    <p className="text-[11px] text-secondary tabular-nums">
                      {p.durationLabel} · {formatPrice(p.priceEur, currency)}/pp
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemovePackageWish(p.id)}
                    className="text-xs text-secondary hover:text-error cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Saved Vehicles */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-secondary">
              Saved Fleet Vehicles ({savedVehicles.length})
            </h4>
            {savedVehicles.length === 0 ? (
              <p className="text-xs text-secondary">Tap the heart icon on any fleet vehicle to save it here.</p>
            ) : (
              savedVehicles.map((v) => (
                <div key={v.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface-container-low">
                  <div>
                    <p className="text-xs font-semibold text-on-surface">{v.name}</p>
                    <p className="text-[11px] text-secondary tabular-nums">
                      {v.category} · {formatPrice(v.dailyRateEur, currency)}/day
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveVehicleWish(v.id)}
                    className="text-xs text-secondary hover:text-error cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant/30 mt-6 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('vehicle');
            }}
            className="py-2.5 rounded-full bg-surface-container text-on-surface text-xs font-semibold cursor-pointer"
          >
            Browse Fleet
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('contact-us');
            }}
            className="py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
          >
            Plan Custom Trip
          </button>
        </div>
      </div>
    </div>
  );
};

interface InfoModalProps {
  topic: 'video' | 'lounges' | 'privacy' | 'terms' | 'cookies' | null;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ topic, onClose }) => {
  const [slot, setSlot] = useState('Tomorrow · 10:30 CET');
  const [email, setEmail] = useState('');
  const [booked, setBooked] = useState(false);

  if (!topic) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif-display text-[22px] text-on-surface font-semibold">
            {topic === 'video' && 'Schedule Video Consultation'}
            {topic === 'lounges' && 'Concierge Lounge Coordinates'}
            {topic === 'privacy' && 'Privacy & Data Stewardship'}
            {topic === 'terms' && 'Terms of Charter & Escrow'}
            {topic === 'cookies' && 'Cookie Preferences'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-secondary cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {topic === 'video' && (
          booked ? (
            <div className="p-4 rounded-xl bg-surface-container-low text-xs text-on-surface space-y-2">
              <p className="font-bold text-primary-container">Consultation Confirmed</p>
              <p>A Google Meet calendar invite for <strong>{slot}</strong> has been sent to <strong>{email}</strong>.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes('@')) setBooked(true);
              }}
              className="space-y-3"
            >
              <p className="text-xs text-secondary">
                Meet directly with our senior Tirana or Sarandë itinerary curator for a 20-minute private route planning session.
              </p>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low px-3 py-2.5 text-xs font-semibold text-on-surface"
              >
                <option>Tomorrow · 10:30 CET</option>
                <option>Tomorrow · 16:00 CET</option>
                <option>Friday · 11:00 CET</option>
              </select>
              <input
                type="email"
                required
                placeholder="Your email for video invite *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low px-3 py-2.5 text-xs text-on-surface"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
              >
                Confirm Video Session
              </button>
            </form>
          )
        )}

        {topic === 'lounges' && (
          <div className="space-y-3 text-xs text-secondary">
            <div className="p-3 rounded-xl bg-surface-container-low">
              <p className="font-bold text-on-surface">Tirana Central Lounge (Blloku)</p>
              <p>Rruga Ismail Qemali · 41.3189° N, 19.8147° E</p>
              <p className="text-primary-container font-semibold mt-1">Chauffeur bay &amp; espresso bar open Mon–Sat</p>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low">
              <p className="font-bold text-on-surface">Sarandë Marina Seaside Lounge</p>
              <p>Port Promenade, Quay 4 · 39.8736° N, 20.0029° E</p>
              <p className="text-primary-container font-semibold mt-1">Direct catamaran &amp; speedboat tender boarding</p>
            </div>
          </div>
        )}

        {topic === 'privacy' && (
          <p className="text-xs text-secondary leading-relaxed">
            ALBA JOURNEYS processes guest passports, driver licences, and itinerary preferences exclusively for border transit permits, marine manifests, and boutique accommodation check-ins under EU GDPR standards.
          </p>
        )}

        {topic === 'terms' && (
          <p className="text-xs text-secondary leading-relaxed">
            All vehicle and group package deposits (20%) are held in a protected client escrow account. Free cancellation applies up to 48 hours prior to vehicle pickup or 14 days prior to group departure embarkation.
          </p>
        )}

        {topic === 'cookies' && (
          <p className="text-xs text-secondary leading-relaxed">
            Essential session storage is active to preserve your selected currency, saved wishlist items, and custom trip planner drafts locally in your browser.
          </p>
        )}
      </div>
    </div>
  );
};
