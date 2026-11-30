import { useState } from 'react';
import {
  AccountDrawer,
  InfoModal,
  PackageDetailModal,
  PackageReserveModal,
  VehicleReserveModal,
} from './components/BookingModals';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PACKAGES } from './data/albaData';
import { ContactPlannerPage } from './pages/ContactPlannerPage';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { VehiclePage } from './pages/VehiclePage';
import { BookingRecord, CurrencyCode, PlannerDraft, RouteId, ServiceMode, TravelPackage, Vehicle } from './types';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RouteId>('home');
  const [currency, setCurrency] = useState<CurrencyCode>('EUR');
  const [packages, setPackages] = useState<TravelPackage[]>(PACKAGES);

  // Navigation context filters passed from Home hero console
  const [vehicleInitialHub, setVehicleInitialHub] = useState<string>('tia');
  const [vehicleInitialCategory, setVehicleInitialCategory] = useState<string | undefined>(undefined);
  const [packageInitialRegion, setPackageInitialRegion] = useState<string>('all');
  const [plannerInitialStyle, setPlannerInitialStyle] = useState<PlannerDraft['journeyStyle']>('group');

  // Wishlist & Bookings state
  const [wishlistVehicleIds, setWishlistVehicleIds] = useState<string[]>([]);
  const [wishlistPackageIds, setWishlistPackageIds] = useState<string[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);

  // Active modals & drawers
  const [detailPackage, setDetailPackage] = useState<TravelPackage | null>(null);
  const [reservePackage, setReservePackage] = useState<TravelPackage | null>(null);
  const [reserveVehicleCtx, setReserveVehicleCtx] = useState<{
    vehicle: Vehicle;
    options: { station: string; pickupDate: string; returnDate: string; serviceMode: ServiceMode; days: number };
  } | null>(null);
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
  const [infoModalTopic, setInfoModalTopic] = useState<'video' | 'lounges' | 'privacy' | 'terms' | 'cookies' | null>(null);

  const handleNavigate = (route: RouteId) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCycleCurrency = () => {
    setCurrency((prev) => (prev === 'EUR' ? 'USD' : prev === 'USD' ? 'GBP' : 'EUR'));
  };

  const handleToggleVehicleWish = (id: string) => {
    setWishlistVehicleIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleTogglePackageWish = (id: string) => {
    setWishlistPackageIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleConfirmPackageBooking = (pkgId: string, seats: number, booking: BookingRecord) => {
    setPackages((prev) =>
      prev.map((p) =>
        p.id === pkgId ? { ...p, bookedSeats: Math.min(p.maxGuests, p.bookedSeats + seats) } : p
      )
    );
    setBookings((prev) => [booking, ...prev]);
  };

  const handleConfirmVehicleBooking = (booking: BookingRecord) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleSubmitDossier = (booking: BookingRecord) => {
    setBookings((prev) => [booking, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        currency={currency}
        onCycleCurrency={handleCycleCurrency}
        savedCount={wishlistVehicleIds.length + wishlistPackageIds.length}
        bookingsCount={bookings.length}
        onOpenAccountDrawer={() => setAccountDrawerOpen(true)}
      />

      <main className="w-full pt-20 flex-1">
        {activeRoute === 'home' && (
          <HomePage
            currency={currency}
            packages={packages}
            onNavigate={handleNavigate}
            onSearchVehicle={(hub, category) => {
              setVehicleInitialHub(hub);
              setVehicleInitialCategory(category);
              handleNavigate('vehicle');
            }}
            onSearchPackages={(region) => {
              setPackageInitialRegion(region);
              handleNavigate('package');
            }}
            onReservePackage={(pkg) => setReservePackage(pkg)}
            onViewPackage={(pkg) => setDetailPackage(pkg)}
            onPrefillPlanner={(style) => {
              setPlannerInitialStyle(style);
              handleNavigate('contact-us');
            }}
          />
        )}

        {activeRoute === 'vehicle' && (
          <VehiclePage
            currency={currency}
            initialHub={vehicleInitialHub}
            initialCategory={vehicleInitialCategory}
            wishlistVehicleIds={wishlistVehicleIds}
            onToggleWishlist={handleToggleVehicleWish}
            onReserveVehicle={(vehicle, options) => setReserveVehicleCtx({ vehicle, options })}
            onNavigate={handleNavigate}
          />
        )}

        {activeRoute === 'package' && (
          <PackagesPage
            currency={currency}
            packages={packages}
            initialRegion={packageInitialRegion}
            wishlistPackageIds={wishlistPackageIds}
            onToggleWishlist={handleTogglePackageWish}
            onViewPackage={(pkg) => setDetailPackage(pkg)}
            onReservePackage={(pkg) => setReservePackage(pkg)}
            onNavigate={handleNavigate}
            onOpenVideoConsult={() => setInfoModalTopic('video')}
          />
        )}

        {activeRoute === 'contact-us' && (
          <ContactPlannerPage
            initialStyle={plannerInitialStyle}
            onNavigate={handleNavigate}
            onSubmitDossier={handleSubmitDossier}
            onOpenLoungeMap={() => setInfoModalTopic('lounges')}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenPolicyModal={(topic) => setInfoModalTopic(topic)}
      />

      {/* Modals & Drawers */}
      {detailPackage && (
        <PackageDetailModal
          pkg={detailPackage}
          currency={currency}
          onClose={() => setDetailPackage(null)}
          onReserve={(pkg) => {
            setDetailPackage(null);
            setReservePackage(pkg);
          }}
        />
      )}

      {reservePackage && (
        <PackageReserveModal
          pkg={reservePackage}
          currency={currency}
          onClose={() => setReservePackage(null)}
          onConfirm={handleConfirmPackageBooking}
        />
      )}

      {reserveVehicleCtx && (
        <VehicleReserveModal
          vehicle={reserveVehicleCtx.vehicle}
          options={reserveVehicleCtx.options}
          currency={currency}
          onClose={() => setReserveVehicleCtx(null)}
          onConfirm={handleConfirmVehicleBooking}
        />
      )}

      <AccountDrawer
        isOpen={accountDrawerOpen}
        onClose={() => setAccountDrawerOpen(false)}
        currency={currency}
        wishlistVehicleIds={wishlistVehicleIds}
        wishlistPackageIds={wishlistPackageIds}
        bookings={bookings}
        onNavigate={handleNavigate}
        onRemoveVehicleWish={handleToggleVehicleWish}
        onRemovePackageWish={handleTogglePackageWish}
      />

      <InfoModal topic={infoModalTopic} onClose={() => setInfoModalTopic(null)} />
    </div>
  );
}
