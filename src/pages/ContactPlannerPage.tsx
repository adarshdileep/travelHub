import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { CONCIERGE_FAQS, CONTACT_MAP_IMAGE, CONTACT_VIGNETTE_IMAGE } from '../data/albaData';
import { BookingRecord, PlannerDraft, RouteId } from '../types';

interface ContactPlannerPageProps {
  initialStyle?: PlannerDraft['journeyStyle'];
  onNavigate: (route: RouteId) => void;
  onSubmitDossier: (booking: BookingRecord) => void;
  onOpenLoungeMap: () => void;
}

const DESTINATION_OPTIONS = [
  'Albanian Riviera & Ksamil',
  'Theth & Valbona Alps',
  'Berat & Gjirokastër UNESCO',
  'Lake Koman Fjord Voyage',
  'Tirana Diplomatic Quarter',
];

const DATE_WINDOWS = [
  'May 18, 2025 – May 28, 2025',
  'Jun 14, 2025 – Jun 21, 2025',
  'Jul 10, 2025 – Jul 19, 2025',
  'Aug 04, 2025 – Aug 12, 2025',
  'Sep 12, 2025 – Sep 20, 2025',
];

const CULINARY_OPTIONS = [
  'Private Sommelier Wine Pairing',
  'Sea-to-Table Fisherman Catch',
  'Organic Alpine Farm Feast',
  'Vegetarian / Plant-Forward Tasting',
];

export const ContactPlannerPage: React.FC<ContactPlannerPageProps> = ({
  initialStyle = 'group',
  onNavigate,
  onSubmitDossier,
  onOpenLoungeMap,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string>('');

  const [draft, setDraft] = useState<PlannerDraft>(() => {
    try {
      const saved = localStorage.getItem('alba_planner_draft');
      if (saved) {
        const parsed = JSON.parse(saved) as PlannerDraft;
        return { ...parsed, journeyStyle: initialStyle || parsed.journeyStyle };
      }
    } catch {
      // ignore storage errors
    }
    return {
      journeyStyle: initialStyle,
      destinations: ['Albanian Riviera & Ksamil'],
      dateRange: 'May 18, 2025 – May 28, 2025',
      adults: 2,
      children: 0,
      vehicleTier: 'alpine-prado',
      accommodationTier: 'clifftop-villa',
      culinaryFocus: ['Private Sommelier Wine Pairing'],
      guestName: '',
      guestEmail: '',
      guestPhone: '',
      replyChannel: 'whatsapp',
      notes: '',
    };
  });

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const toggleDestination = (dest: string) => {
    setDraft((prev) => {
      const exists = prev.destinations.includes(dest);
      if (exists && prev.destinations.length === 1) return prev;
      return {
        ...prev,
        destinations: exists ? prev.destinations.filter((d) => d !== dest) : [...prev.destinations, dest],
      };
    });
  };

  const toggleCulinary = (item: string) => {
    setDraft((prev) => ({
      ...prev,
      culinaryFocus: prev.culinaryFocus.includes(item)
        ? prev.culinaryFocus.filter((c) => c !== item)
        : [...prev.culinaryFocus, item],
    }));
  };

  const adjustParty = (field: 'adults' | 'children', delta: number) => {
    setDraft((prev) => {
      const next = prev[field] + delta;
      if (field === 'adults') return { ...prev, adults: Math.max(1, Math.min(14, next)) };
      return { ...prev, children: Math.max(0, Math.min(10, next)) };
    });
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem('alba_planner_draft', JSON.stringify(draft));
    } catch {
      // ignore
    }
    showToast('Draft saved. Your itinerary preferences are preserved.');
  };

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleContinueStep = () => {
    setValidationError(null);
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      setStep(3);
      return;
    }
    if (step === 3) {
      if (!draft.guestName.trim() || !draft.guestEmail.includes('@')) {
        setValidationError('Please enter your full name and a valid email address for dossier delivery.');
        return;
      }
      const refCode = `ALBA-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedRef(refCode);
      const estimatedEur = (draft.adults * 420 + draft.children * 210) * (draft.journeyStyle === 'bespoke' ? 1.4 : 1);
      onSubmitDossier({
        id: refCode,
        type: 'custom',
        title: `Bespoke Dossier · ${draft.destinations[0]}`,
        subtitle: `${draft.journeyStyle.toUpperCase()} · ${draft.vehicleTier}`,
        dates: draft.dateRange,
        guestsOrDays: `${draft.adults} Adults${draft.children > 0 ? `, ${draft.children} Children` : ''}`,
        totalEur: Math.round(estimatedEur),
        depositEur: 0,
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        referenceCode: refCode,
      });
      setStep(4);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-primary text-on-primary px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 text-xs font-semibold">
          <span className="material-symbols-outlined text-[18px] text-primary-fixed">check_circle</span>
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Breadcrumbs & Top Band */}
      <div className="w-full bg-surface-container-low/70 py-2.5 border-b border-outline-variant/25">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 flex items-center justify-between">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-on-surface-variant text-xs font-medium">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-primary-container transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
            <span className="text-primary-container font-semibold">Contact Us &amp; Plan Your Trip</span>
          </nav>
          <div className="hidden sm:flex items-center gap-1.5 text-on-surface-variant text-[11px] uppercase tracking-wider font-semibold">
            <span className="material-symbols-outlined text-[15px] text-primary-container">support_agent</span>
            <span>Riviera Specialists On Call Now</span>
          </div>
        </div>
      </div>

      {/* Editorial Hero Section */}
      <section className="relative w-full overflow-hidden bg-surface py-10 lg:py-14">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-primary-fixed/40 text-on-primary-fixed-variant text-[11px] uppercase tracking-widest font-semibold w-fit">
                <span className="material-symbols-outlined text-[15px]">room_service</span>
                <span>Bespoke Voyage Advisory</span>
              </div>
              <h1 className="font-serif-display text-[36px] sm:text-[42px] text-primary tracking-tight leading-tight mt-1 font-semibold [text-wrap:balance]">
                Contact Our Concierge &amp; Plan Your Trip
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant max-w-3xl leading-relaxed mt-1">
                Whether you want to join an existing group holiday package, book a dedicated vehicle, or craft a 100% custom itinerary across Albania and the Mediterranean, our specialist team is on call 24/7.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end">
              <div className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex items-center gap-4 w-full lg:max-w-xs">
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary-container shrink-0">
                  <span className="material-symbols-outlined text-[24px]">verified_user</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-on-surface font-semibold">Concierge Escrow</span>
                  <span className="text-xs text-secondary">
                    ATOL-equivalent consumer protection across all Riviera itineraries.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Master Workdesk */}
      <section className="w-full pb-16">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: 4-Step Interactive Dossier Builder */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="p-6 lg:p-8 rounded-xl bg-surface-container-lowest shadow-[0_8px_24px_rgba(37,43,41,0.06)] relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-container via-surface-tint to-primary-fixed" />

                {/* Card Header & Progress */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-secondary font-semibold">
                      Itinerary Conception Engine
                    </span>
                    <h2 className="font-serif-display text-[28px] sm:text-[32px] text-primary mt-0.5 font-medium">
                      Tailor Your Dream Journey
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-primary-container px-3 py-1 rounded-md bg-primary-fixed/35 tabular-nums">
                      Step {step} of 4
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full grid grid-cols-4 gap-2 mb-6">
                  {[1, 2, 3, 4].map((idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={idx > step && step !== 4}
                      onClick={() => idx < step && setStep(idx as 1 | 2 | 3 | 4)}
                      aria-label={`Go to step ${idx}`}
                      className={`h-1.5 rounded-full transition-colors ${
                        idx <= step ? 'bg-primary-container cursor-pointer' : 'bg-surface-container-high'
                      }`}
                    />
                  ))}
                </div>

                {validationError && (
                  <div className="mb-4 p-3 rounded-lg bg-error-container text-on-error-container text-xs font-semibold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">error</span>
                    <span>{validationError}</span>
                  </div>
                )}

                {/* STEP 1 */}
                {step === 1 && (
                  <div className="flex flex-col gap-6">
                    {/* 1. Journey Style */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-on-surface">
                          1. Select Journey Format &amp; Style
                        </span>
                        <span className="text-xs text-secondary">Choose primary mode</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {(
                          [
                            {
                              value: 'group',
                              title: 'Curated Group Holiday',
                              desc: 'Join intimate cohort of max 10-12 travelers',
                            },
                            {
                              value: 'self-drive',
                              title: 'Self-Drive & Villa Bundle',
                              desc: 'Hand-picked vehicle + secluded coastal stays',
                            },
                            {
                              value: 'chauffeur',
                              title: 'Private Chauffeur & Yacht',
                              desc: 'Dedicated skipper, driver & coastal transit',
                            },
                            {
                              value: 'bespoke',
                              title: '100% Bespoke Odyssey',
                              desc: 'Completely customized white-glove itinerary',
                            },
                          ] as const
                        ).map((opt) => (
                          <label
                            key={opt.value}
                            className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all border ${
                              draft.journeyStyle === opt.value
                                ? 'bg-surface-container border-primary-container/40'
                                : 'bg-surface-container-low hover:bg-surface-container border-transparent'
                            }`}
                          >
                            <input
                              type="radio"
                              name="journey_style"
                              checked={draft.journeyStyle === opt.value}
                              onChange={() => setDraft((d) => ({ ...d, journeyStyle: opt.value }))}
                              className="mt-1 accent-primary-container h-4 w-4 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-xs font-semibold text-on-surface">{opt.title}</span>
                              <span className="text-xs text-secondary mt-0.5">{opt.desc}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* 2. Destinations */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-on-surface">
                          2. Destination &amp; Regional Preferences
                        </span>
                        <span className="text-xs text-secondary">Multi-select any that appeal</span>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {DESTINATION_OPTIONS.map((dest) => {
                          const selected = draft.destinations.includes(dest);
                          return (
                            <button
                              key={dest}
                              type="button"
                              onClick={() => toggleDestination(dest)}
                              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                                selected
                                  ? 'bg-primary-container text-on-primary shadow-sm'
                                  : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                              }`}
                            >
                              <span className="material-symbols-outlined text-[16px]">
                                {selected ? 'check' : 'add'}
                              </span>
                              <span>{dest}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 3. Dates & Party Size */}
                    <div className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-on-surface">
                        3. Travel Window &amp; Party Composition
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="flex flex-col gap-1">
                          <span className="text-[11px] text-secondary uppercase font-semibold">
                            Estimated Dates
                          </span>
                          <div className="relative flex items-center bg-surface-container-low rounded-lg px-3 py-2.5">
                            <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-2">
                              calendar_month
                            </span>
                            <select
                              value={draft.dateRange}
                              onChange={(e) => setDraft((d) => ({ ...d, dateRange: e.target.value }))}
                              className="w-full bg-transparent text-xs font-semibold text-on-surface focus:outline-none cursor-pointer"
                            >
                              {DATE_WINDOWS.map((win) => (
                                <option key={win} value={win}>
                                  {win}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1">
                          <span className="text-[11px] text-secondary uppercase font-semibold">Party Size</span>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex items-center justify-between px-3 py-2 bg-surface-container-low rounded-lg">
                              <div className="flex flex-col">
                                <span className="text-xs font-semibold text-on-surface">Adults</span>
                                <span className="text-[10px] text-secondary">Age 13+</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => adjustParty('adults', -1)}
                                  className="w-6 h-6 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center font-bold shadow-xs hover:bg-surface-container-high cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="text-xs font-semibold w-4 text-center tabular-nums">
                                  {draft.adults}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => adjustParty('adults', 1)}
                                  className="w-6 h-6 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center font-bold shadow-xs hover:bg-surface-container-high cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            <div className="flex items-center justify-between px-3 py-2 bg-surface-container-low rounded-lg">
                              <div className="flex flex-col">
                                <span className="text-xs font-semibold text-on-surface">Children</span>
                                <span className="text-[10px] text-secondary">Age 0-12</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => adjustParty('children', -1)}
                                  className="w-6 h-6 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center font-bold shadow-xs hover:bg-surface-container-high cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="text-xs font-semibold w-4 text-center tabular-nums">
                                  {draft.children}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => adjustParty('children', 1)}
                                  className="w-6 h-6 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center font-bold shadow-xs hover:bg-surface-container-high cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 4. Fleet Tier */}
                    <div className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-on-surface">
                        4. Dedicated Riviera Fleet Tier
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                        {(
                          [
                            {
                              id: 'compact-suv',
                              icon: 'directions_car',
                              label: 'Compact SUV',
                              sub: 'Coastal roads',
                            },
                            {
                              id: 'alpine-prado',
                              icon: 'airport_shuttle',
                              label: 'Alpine 4WD Prado',
                              sub: 'Valbona pass',
                            },
                            {
                              id: 'luxury-sedan',
                              icon: 'local_taxi',
                              label: 'Mercedes Sedan',
                              sub: 'Diplomatic & Wine',
                            },
                            {
                              id: 'vip-minivan',
                              icon: 'directions_bus',
                              label: 'VIP Minivan V-Class',
                              sub: 'Family & Luggage',
                            },
                          ] as const
                        ).map((v) => (
                          <label
                            key={v.id}
                            className={`flex flex-col p-3 rounded-lg cursor-pointer transition-all border ${
                              draft.vehicleTier === v.id
                                ? 'bg-surface-container border-primary-container/50'
                                : 'bg-surface-container-low hover:bg-surface-container border-transparent'
                            }`}
                          >
                            <input
                              type="radio"
                              name="vehicle_type"
                              checked={draft.vehicleTier === v.id}
                              onChange={() => setDraft((d) => ({ ...d, vehicleTier: v.id }))}
                              className="accent-primary-container mb-2 self-start"
                            />
                            <span className="material-symbols-outlined text-primary-container text-[22px] mb-1">
                              {v.icon}
                            </span>
                            <span className="text-xs font-semibold text-on-surface">{v.label}</span>
                            <span className="text-[11px] text-secondary">{v.sub}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-on-surface">
                        5. Preferred Sanctuary &amp; Lodging Tier
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(
                          [
                            {
                              id: 'clifftop-villa',
                              title: 'Private Clifftop Villa',
                              desc: 'Infinity pool overlooking Dhërmi or Ksamil bays',
                            },
                            {
                              id: 'boutique-hotel',
                              title: '5-Star Coastal Boutique Hotel',
                              desc: 'Seaside promenade suites with concierge beach deck',
                            },
                            {
                              id: 'alpine-chalet',
                              title: 'Handcrafted Alpine Cedar Chalet',
                              desc: 'Valbona & Theth stone lodges with mountain hearths',
                            },
                            {
                              id: 'ottoman-mansion',
                              title: 'Restored 18th-Century Manor',
                              desc: 'UNESCO heritage residences in Berat & Gjirokastër',
                            },
                          ] as const
                        ).map((acc) => (
                          <button
                            key={acc.id}
                            type="button"
                            onClick={() => setDraft((d) => ({ ...d, accommodationTier: acc.id }))}
                            className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                              draft.accommodationTier === acc.id
                                ? 'bg-surface-container border-primary-container'
                                : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                            }`}
                          >
                            <p className="text-sm font-semibold text-on-surface">{acc.title}</p>
                            <p className="text-xs text-secondary mt-1">{acc.desc}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-on-surface">
                        6. Culinary &amp; Curated Add-Ons
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {CULINARY_OPTIONS.map((item) => {
                          const selected = draft.culinaryFocus.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleCulinary(item)}
                              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                                selected
                                  ? 'bg-primary-container text-on-primary shadow-sm'
                                  : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                              }`}
                            >
                              <span className="material-symbols-outlined text-[16px]">
                                {selected ? 'check' : 'add'}
                              </span>
                              <span>{item}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-semibold text-on-surface">
                        Special Requests or Flight Arrival Notes
                      </label>
                      <textarea
                        rows={3}
                        value={draft.notes}
                        onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
                        placeholder="E.g. Corfu ferry crossing timing, private skipper preference, celebrating an anniversary..."
                        className="w-full rounded-xl bg-surface-container-low p-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30"
                      />
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <div className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-secondary">
                          Lead Traveler Name *
                        </label>
                        <input
                          type="text"
                          value={draft.guestName}
                          onChange={(e) => setDraft((d) => ({ ...d, guestName: e.target.value }))}
                          placeholder="Dr. Lukas Miller"
                          className="w-full rounded-lg bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-secondary">
                          Email for Dossier Delivery *
                        </label>
                        <input
                          type="email"
                          value={draft.guestEmail}
                          onChange={(e) => setDraft((d) => ({ ...d, guestEmail: e.target.value }))}
                          placeholder="lukas.miller@example.com"
                          className="w-full rounded-lg bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-secondary">
                          WhatsApp / Phone Number
                        </label>
                        <input
                          type="tel"
                          value={draft.guestPhone}
                          onChange={(e) => setDraft((d) => ({ ...d, guestPhone: e.target.value }))}
                          placeholder="+44 7700 900077"
                          className="w-full rounded-lg bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-secondary">
                          Preferred Proposal Channel
                        </label>
                        <select
                          value={draft.replyChannel}
                          onChange={(e) =>
                            setDraft((d) => ({
                              ...d,
                              replyChannel: e.target.value as PlannerDraft['replyChannel'],
                            }))
                          }
                          className="w-full rounded-lg bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface focus:outline-none cursor-pointer"
                        >
                          <option value="whatsapp">WhatsApp Concierge Desk (&lt; 24h)</option>
                          <option value="email">PDF Route Dossier via Email</option>
                          <option value="video">15-Min Video Briefing + PDF</option>
                        </select>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-surface-container-low space-y-2 text-xs">
                      <p className="font-bold text-primary-container uppercase tracking-wider">
                        Dossier Blueprint Summary
                      </p>
                      <p className="text-on-surface">
                        <span className="font-semibold">Regions:</span> {draft.destinations.join(', ')}
                      </p>
                      <p className="text-on-surface">
                        <span className="font-semibold">Window &amp; Party:</span> {draft.dateRange} ·{' '}
                        {draft.adults} Adults{draft.children > 0 ? `, ${draft.children} Children` : ''}
                      </p>
                      <p className="text-on-surface">
                        <span className="font-semibold">Fleet &amp; Lodging:</span> {draft.vehicleTier} ·{' '}
                        {draft.accommodationTier}
                      </p>
                    </div>
                  </div>
                )}

                {/* STEP 4: CONFIRMATION */}
                {step === 4 && (
                  <div className="p-6 rounded-xl bg-surface-container-low space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[24px]">verified</span>
                      </div>
                      <div>
                        <span className="text-[11px] uppercase tracking-widest text-primary-container font-bold">
                          Dossier Dispatched · Ref {submittedRef}
                        </span>
                        <h3 className="font-serif-display text-[22px] text-on-surface font-semibold">
                          Your Bespoke Proposal Is Being Assembled
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-secondary leading-relaxed">
                      Thank you, <strong className="text-on-surface">{draft.guestName}</strong>. Our Tirana and Sarandë Riviera curators will deliver your complete daily itinerary, verified villa holds, and fleet allocation via{' '}
                      <strong className="text-on-surface">{draft.replyChannel.toUpperCase()}</strong> ({draft.guestEmail}) within 24 hours.
                    </p>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(submittedRef, 'Reference copied')}
                        className="px-4 py-2 rounded-full bg-surface-container-lowest text-primary-container text-xs font-semibold shadow-sm cursor-pointer"
                      >
                        {copiedText === 'Reference copied' ? 'Copied Reference!' : `Copy Ref: ${submittedRef}`}
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-4 py-2 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                      >
                        Plan Another Trip
                      </button>
                    </div>
                  </div>
                )}

                {/* Navigation & Actions */}
                {step < 4 && (
                  <div className="flex flex-col gap-4 pt-6 mt-6 border-t border-outline-variant/25">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                          className="px-5 py-3.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high text-sm font-semibold cursor-pointer"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleContinueStep}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold py-3.5 px-6 rounded-full shadow-md transition-all cursor-pointer"
                      >
                        <span>
                          {step === 1
                            ? 'Continue to Itinerary Customization'
                            : step === 2
                              ? 'Continue to Traveler Details'
                              : 'Submit Bespoke Dossier Request'}
                        </span>
                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveDraft}
                        className="px-5 py-3.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span className="material-symbols-outlined text-[18px]">bookmark_add</span>
                        <span>Save Draft</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2 p-3 rounded-lg bg-surface-container-low text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px] text-primary-container shrink-0">
                        verified
                      </span>
                      <span className="text-xs">
                        <strong>Zero commitment inquiry</strong> · Complimentary 24-hr bespoke proposal delivered to your email/WhatsApp.
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Editorial Imagery & Testimonial Vignette */}
              <div className="p-6 rounded-xl bg-surface-container-low flex flex-col md:flex-row gap-5 items-center">
                <div className="w-full md:w-44 h-32 rounded-lg overflow-hidden shrink-0 shadow-sm">
                  <ResilientImage
                    src={CONTACT_VIGNETTE_IMAGE}
                    alt="Sunlit luxury seaside villa terrace overlooking the turquoise Ionian sea in Ksamil"
                    className="w-full h-full object-cover"
                    fallbackLabel="Ksamil Villa Terrace"
                    fallbackIcon="villa"
                  />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-0.5 text-tertiary-container mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-[16px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                    <span className="text-xs text-on-surface ml-1.5 font-semibold">
                      5.0 / 5.0 Private Guest Rating
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant italic leading-relaxed">
                    “Alba Journeys arranged a seamless coast-to-alps transit with a private skipper in Himara. Flawless communication through their WhatsApp desk at every leg.”
                  </p>
                  <span className="text-xs text-primary-container font-semibold mt-1.5">
                    — Lord &amp; Lady H., Cotswolds UK
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Direct Contact, Fast Desk & Lounges */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* WhatsApp 24/7 Fast Desk */}
              <div className="p-6 rounded-xl bg-primary text-on-primary shadow-lg relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-primary-container/40 blur-2xl pointer-events-none" />
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-primary-fixed">forum</span>
                    <span className="text-[11px] uppercase tracking-widest text-primary-fixed-dim font-bold">
                      24/7 Priority Channel
                    </span>
                  </div>
                  <span className="text-[11px] bg-primary-container px-2.5 py-0.5 rounded text-primary-fixed-dim font-semibold">
                    Reply &lt; 5 mins
                  </span>
                </div>
                <h3 className="font-serif-display text-[22px] text-on-primary font-semibold mt-3 mb-1">
                  WhatsApp Concierge Fast Desk
                </h3>
                <p className="text-sm text-primary-fixed-dim leading-relaxed">
                  Instant quote reviews, driver dispatch updates, and direct yacht charter availability via encrypted messaging.
                </p>
                <div className="mt-4 pt-3 border-t border-primary-container/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-[11px] text-primary-fixed-dim uppercase tracking-wider">Fast Line</span>
                    <span className="font-serif-display text-[20px] font-semibold tracking-tight text-on-primary tabular-nums">
                      +355 69 000 0000
                    </span>
                  </div>
                  <a
                    href="https://wa.me/355690000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface text-primary text-xs font-semibold hover:bg-surface-container transition-all shadow-sm whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px] text-surface-tint">chat</span>
                    <span>Start Chat</span>
                  </a>
                </div>
              </div>

              {/* Direct VIP Desks & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy('+355 4 220 8900', 'phone')}
                  className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between text-left hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-primary-container mb-2 w-full">
                    <span className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[20px]">phone_in_talk</span>
                      <span className="text-xs font-semibold text-on-surface">Direct VIP Desk</span>
                    </span>
                    <span className="text-[10px] font-semibold text-primary-container">
                      {copiedText === 'phone' ? 'Copied' : 'Copy'}
                    </span>
                  </div>
                  <span className="font-serif-display text-[17px] text-primary-container font-semibold tracking-tight tabular-nums">
                    +355 4 220 8900
                  </span>
                  <span className="text-[11px] text-secondary mt-1">Multi-lingual: EN, IT, DE, SQ</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('concierge@albajourneys.com', 'email')}
                  className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between text-left hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-primary-container mb-2 w-full">
                    <span className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[20px]">mail</span>
                      <span className="text-xs font-semibold text-on-surface">Bespoke Inquiries</span>
                    </span>
                    <span className="text-[10px] font-semibold text-primary-container">
                      {copiedText === 'email' ? 'Copied' : 'Copy'}
                    </span>
                  </div>
                  <span className="text-xs text-primary font-semibold truncate w-full">
                    concierge@albajourneys.com
                  </span>
                  <span className="text-[11px] text-secondary mt-1">Formal dossiers &amp; RFP proposals</span>
                </button>
              </div>

              {/* Physical Concierge Lounges */}
              <div className="p-6 rounded-xl bg-surface-container-lowest shadow-[0_2px_4px_rgba(22,78,67,0.03)] flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary-container text-[20px]">storefront</span>
                    <h4 className="font-serif-display text-[20px] text-on-surface font-semibold">
                      Concierge Lounges
                    </h4>
                  </div>
                  <span className="text-[11px] text-secondary uppercase font-semibold">In-Person Welcome</span>
                </div>

                <div className="p-3 rounded-lg bg-surface-container-low flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container shrink-0 shadow-xs">
                    <span className="material-symbols-outlined text-[20px]">location_city</span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-on-surface">Tirana Central Lounge</span>
                      <span className="text-[10px] text-primary-container font-semibold">· Headquarters</span>
                    </div>
                    <p className="text-xs text-secondary mt-0.5">
                      Rruga Ismail Qemali, Blloku Diplomatic District
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5 text-secondary text-[11px]">
                      <span>Mon–Sat: 08:30 – 20:00</span>
                      <span>·</span>
                      <span className="text-primary-container font-semibold">Chauffeur drop-off bay</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-surface-container-low flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container shrink-0 shadow-xs">
                    <span className="material-symbols-outlined text-[20px]">anchor</span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-on-surface">Sarandë Marina Seaside Lounge</span>
                      <span className="text-[10px] text-tertiary-container font-semibold">· Harbor Front</span>
                    </div>
                    <p className="text-xs text-secondary mt-0.5">Quay 4, Private Berth Dock &amp; Tender Slip</p>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5 text-secondary text-[11px]">
                      <span>Daily: 07:00 – 22:30</span>
                      <span>·</span>
                      <span className="text-primary-container font-semibold">Direct Yacht Tender Access</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenLoungeMap}
                  className="w-full h-36 rounded-lg relative overflow-hidden flex items-end p-3 cursor-pointer group text-left"
                >
                  <div className="absolute inset-0 w-full h-full">
                    <ResilientImage
                      src={CONTACT_MAP_IMAGE}
                      alt="Tirana and Sarandë concierge lounge map preview"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      fallbackLabel="Tirana & Sarandë Lounges"
                      fallbackIcon="map"
                    />
                  </div>
                  <div className="relative z-10 bg-surface-container-lowest/92 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 shadow-xs">
                    <span className="material-symbols-outlined text-[16px] text-primary-container">pin_drop</span>
                    <span className="text-[11px] text-on-surface font-semibold">
                      Tap to view GPS coordinates for lounges
                    </span>
                  </div>
                </button>
              </div>

              {/* Frequently Asked Questions Accordion */}
              <div className="p-6 rounded-xl bg-surface-container-lowest shadow-[0_2px_4px_rgba(22,78,67,0.03)] flex flex-col gap-2.5">
                <div className="flex items-center justify-between pb-1">
                  <h4 className="font-serif-display text-[20px] text-on-surface font-semibold">Concierge FAQ</h4>
                  <span className="text-xs text-secondary">Common questions</span>
                </div>

                {CONCIERGE_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="rounded-lg bg-surface-container-low overflow-hidden transition-all">
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full p-3 text-left flex items-center justify-between text-xs font-semibold text-on-surface hover:text-primary-container cursor-pointer gap-2"
                      >
                        <span>{faq.question}</span>
                        <span
                          className={`material-symbols-outlined text-[18px] transition-transform duration-200 shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        >
                          expand_more
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-3 pb-3 text-xs text-secondary leading-relaxed">{faq.answer}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
