export type RouteId = 'home' | 'vehicle' | 'package' | 'contact-us';

export type CurrencyCode = 'EUR' | 'USD' | 'GBP';

export type ServiceMode = 'self-drive' | 'chauffeur';

export interface VehicleSpec {
  icon: string;
  label: string;
}

export interface Vehicle {
  id: string;
  name: string;
  subtitle: string;
  category: 'Compact SUV' | 'Heavy Duty 4x4' | 'Luxury Sedan' | 'Executive Minivans' | 'Compact Hatchback';
  badgeSecondary: string;
  badgeStyle: 'primary' | 'tertiary' | 'surface' | 'fixed' | 'secondary';
  dailyRateEur: number;
  rateNote: string;
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Hybrid' | 'Turbo Diesel' | 'Petrol';
  seats: number;
  imageUrl: string;
  imageAlt: string;
  specs: VehicleSpec[];
  assuranceIcon: string;
  assuranceText: string;
  stationHubs: string[];
}

export interface PackageItineraryDay {
  day: string;
  title: string;
  description: string;
}

export interface TravelPackage {
  id: string;
  title: string;
  kicker: string;
  category: 'group' | 'bundle' | 'cruise';
  region: 'riviera' | 'alps' | 'unesco' | 'sarande';
  travelMonth: string;
  durationDays: number;
  durationLabel: string;
  routeSummary: string;
  description: string;
  rating: number;
  maxGuests: number;
  bookedSeats: number;
  priceEur: number;
  valueTag: string;
  urgencyBadge: string;
  urgencyTone: 'urgent' | 'open' | 'featured';
  imageUrl: string;
  imageAlt: string;
  inclusions: { icon: string; label: string }[];
  itinerary: PackageItineraryDay[];
}

export interface BookingRecord {
  id: string;
  type: 'vehicle' | 'package' | 'custom';
  title: string;
  subtitle: string;
  dates: string;
  guestsOrDays: string;
  totalEur: number;
  depositEur: number;
  createdAt: string;
  referenceCode: string;
}

export interface PlannerDraft {
  journeyStyle: 'group' | 'self-drive' | 'chauffeur' | 'bespoke';
  destinations: string[];
  dateRange: string;
  adults: number;
  children: number;
  vehicleTier: 'compact-suv' | 'alpine-prado' | 'luxury-sedan' | 'vip-minivan';
  accommodationTier: 'clifftop-villa' | 'boutique-hotel' | 'alpine-chalet' | 'ottoman-mansion';
  culinaryFocus: string[];
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  replyChannel: 'whatsapp' | 'email' | 'video';
  notes: string;
}

export interface Review {
  id: string;
  date: string;
  quote: string;
  initials: string;
  author: string;
  originAndService: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
