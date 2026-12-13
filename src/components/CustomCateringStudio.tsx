import {
  BookmarkPlus,
  Calendar,
  Check,
  CheckCircle2,
  MessageCircle,
  Minus,
  Palette,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  Truck,
  Users,
  Wand2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CAKE_TIER_OPTIONS,
  calculateCustomOrderBreakdown,
  CATERING_TRAY_OPTIONS,
  CUSTOM_EVENT_OCCASIONS,
  FINISH_OPTIONS,
  FLAVOR_PROFILE_OPTIONS,
  THEME_COLOR_SWATCHES,
} from '../data/customConfigurator';
import { useStore } from '../hooks/useStore';
import {
  buildWhatsAppCustomRequestMessage,
  createWhatsAppUrl,
  DELIVERY_ZONES,
  formatGhs,
  formatGhsCompact,
  formatShortDateTime,
  getDeliveryZone,
} from '../utils/format';
import { Tilt3DCard } from './Tilt3DCard';
import type { DeliveryZoneId } from '../types/store';

export function CustomCateringStudio() {
  const {
    products,
    activeCustomDraft,
    savedCustomRequests,
    updateActiveCustomDraft,
    addCustomOrderToBag,
    saveCustomRequest,
    markCustomRequestSent,
    deleteCustomRequest,
    resetActiveCustomDraft,
    setIsBagOpen,
  } = useStore();

  const [justAddedCustom, setJustAddedCustom] = useState(false);

  const activeOccasion =
    CUSTOM_EVENT_OCCASIONS.find((o) => o.id === activeCustomDraft.eventType) ??
    CUSTOM_EVENT_OCCASIONS[0];

  const breakdown = useMemo(
    () => calculateCustomOrderBreakdown(activeCustomDraft),
    [activeCustomDraft]
  );

  const selectedRefProduct = products.find(
    (p) => p.id === activeCustomDraft.referenceProductId
  );

  const selectedZone = getDeliveryZone(
    activeCustomDraft.fulfillment === 'pickup'
      ? 'pickup-adenta'
      : activeCustomDraft.deliveryZoneId
  );

  const toggleFlavor = (flavor: string) => {
    const exists = activeCustomDraft.flavorProfiles.includes(flavor);
    if (exists) {
      if (activeCustomDraft.flavorProfiles.length <= 1) return;
      updateActiveCustomDraft({
        flavorProfiles: activeCustomDraft.flavorProfiles.filter(
          (item) => item !== flavor
        ),
      });
    } else {
      const next = [...activeCustomDraft.flavorProfiles, flavor].slice(-3);
      updateActiveCustomDraft({ flavorProfiles: next });
    }
  };

  const adjustTrayCount = (trayId: string, delta: number) => {
    const current = Number(activeCustomDraft.cateringTrays?.[trayId] ?? 0);
    const nextValue = Math.max(0, Math.min(20, current + delta));
    const nextTrays = { ...(activeCustomDraft.cateringTrays ?? {}) };
    if (nextValue === 0) {
      delete nextTrays[trayId];
    } else {
      nextTrays[trayId] = nextValue;
    }
    updateActiveCustomDraft({ cateringTrays: nextTrays });
  };

  const handleAddCustomOrderToBag = () => {
    const added = addCustomOrderToBag(activeCustomDraft);
    if (!added) return;
    setJustAddedCustom(true);
    window.setTimeout(() => setJustAddedCustom(false), 3200);
  };

  const handleSendWhatsAppQuote = () => {
    const saved = saveCustomRequest('Sent to WhatsApp');
    const summary = {
      cakeLabel: breakdown.cakeOption.label,
      cakeBaseGhs: breakdown.cakeBaseGhs,
      finishLabel: breakdown.finishOption.label,
      finishSurchargeGhs: breakdown.finishSurchargeGhs,
      traySummaryLines: breakdown.trayLines.map(
        (line) =>
          `${line.quantity}× ${line.tray.name} (${line.tray.unitLabel}) — ${formatGhs(
            line.lineTotalGhs
          )}`
      ),
      itemsSubtotalGhs: breakdown.itemsSubtotalGhs,
      deliveryFeeGhs: breakdown.deliveryFeeGhs,
      grandTotalGhs: breakdown.grandTotalGhs,
    };
    const message = buildWhatsAppCustomRequestMessage(
      saved,
      summary,
      selectedRefProduct?.name
    );
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const coverageRatio =
    activeCustomDraft.guestCount > 0
      ? Math.round(
          (breakdown.estimatedServings / activeCustomDraft.guestCount) * 100
        )
      : 100;

  return (
    <section
      id="custom-studio"
      className="relative border-t border-[#C89B54]/20 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A83B57]">
              <Wand2 className="h-3.5 w-3.5 text-[#C89B54]" />
              Interactive Custom Cake &amp; Event Catering Configurator
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-[#2C1810] sm:text-5xl">
              Build Your Bespoke Cake &amp; Catering Package
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C3D30] sm:text-base">
              Pick your occasion, combine cake tiers with savory meat pie or
              parfait trays, personalize inscriptions and colors, choose Adenta
              pickup or Accra delivery, and watch your live{' '}
              <strong className="text-[#2C1810]">GH₵ breakdown</strong> update
              instantly — auto-saved locally in your browser.
            </p>
          </div>

          <button
            type="button"
            onClick={resetActiveCustomDraft}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-full border border-[#C89B54]/40 bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#5C3D30] transition-colors hover:border-[#A83B57] hover:text-[#A83B57] md:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Configurator
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT: Multi-Step Interactive Configurator */}
          <div className="space-y-6 lg:col-span-7">
            {/* 1. Event Occasion */}
            <div className="rounded-[2rem] border border-[#C89B54]/30 bg-[#FFFDF9] p-5 shadow-patisserie sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#966B2B]">
                  1 · Choose Event Occasion
                </p>
                <span className="rounded-full bg-[#FAF5EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#A83B57]">
                  {activeCustomDraft.eventType}
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {CUSTOM_EVENT_OCCASIONS.map((occasion) => {
                  const selected = occasion.id === activeCustomDraft.eventType;
                  return (
                    <button
                      key={occasion.id}
                      type="button"
                      onClick={() =>
                        updateActiveCustomDraft({ eventType: occasion.id })
                      }
                      className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                        selected
                          ? 'border-[#A83B57] bg-[#2C1810] text-[#FAF5EE] shadow-md'
                          : 'border-[#C89B54]/30 bg-[#FAF5EE]/70 text-[#2C1810] hover:border-[#A83B57]/60 hover:bg-[#FFFDF9]'
                      }`}
                    >
                      <p className="text-sm font-bold leading-snug">
                        {occasion.label}
                      </p>
                      <p
                        className={`mt-1 text-[11px] leading-snug ${
                          selected ? 'text-[#EED0C2]/80' : 'text-[#6B4A3D]'
                        }`}
                      >
                        {occasion.tagline}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Cake Tiers & Pastry/Dessert Catering Trays */}
            <div className="rounded-[2rem] border border-[#C89B54]/30 bg-[#FFFDF9] p-5 shadow-patisserie sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#966B2B]">
                  2 · Cake Tier Structure &amp; Catering Trays
                </p>
                <span className="text-xs font-bold text-[#2C1810]">
                  Est. Serves ~{breakdown.estimatedServings}
                </span>
              </div>

              {/* Cake Tiers Grid */}
              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CAKE_TIER_OPTIONS.map((tier) => {
                  const selected = tier.id === activeCustomDraft.cakeTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() =>
                        updateActiveCustomDraft({ cakeTierId: tier.id })
                      }
                      className={`flex cursor-pointer items-start justify-between gap-2 rounded-2xl border p-3.5 text-left transition-all ${
                        selected
                          ? 'border-[#A83B57] bg-[#F7E0E6]/45 ring-1 ring-[#A83B57]/35'
                          : 'border-[#C89B54]/28 bg-[#FAF5EE]/65 hover:border-[#C89B54]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#2C1810]">
                          {tier.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#6B4A3D]">
                          {tier.dimensions} · {tier.servesLabel}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#FFFDF9] px-2.5 py-1 text-xs font-bold text-[#966B2B] ring-1 ring-[#C89B54]/30">
                        {tier.priceGhs === 0
                          ? 'GH₵ 0'
                          : formatGhsCompact(tier.priceGhs)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Catering Trays Steppers */}
              <div className="mt-5 border-t border-[#C89B54]/20 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]">
                  Add Pastry, Loaf &amp; Parfait Catering Trays
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {CATERING_TRAY_OPTIONS.map((tray) => {
                    const qty = Number(
                      activeCustomDraft.cateringTrays?.[tray.id] ?? 0
                    );
                    return (
                      <div
                        key={tray.id}
                        className={`flex items-center gap-3 rounded-2xl border p-3 transition-all ${
                          qty > 0
                            ? 'border-[#A83B57]/60 bg-[#FFFDF9] shadow-xs'
                            : 'border-[#C89B54]/25 bg-[#FAF5EE]/55'
                        }`}
                      >
                        <img
                          src={tray.thumbnailSrc}
                          alt={tray.name}
                          className="h-14 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold text-[#2C1810]">
                            {tray.name}
                          </p>
                          <p className="text-[11px] text-[#725042]">
                            {tray.unitLabel} ·{' '}
                            <strong className="text-[#966B2B]">
                              {formatGhsCompact(tray.priceGhs)}
                            </strong>
                          </p>
                          <div className="mt-1.5 inline-flex items-center rounded-full border border-[#C89B54]/35 bg-[#FAF5EE] p-0.5">
                            <button
                              type="button"
                              onClick={() => adjustTrayCount(tray.id, -1)}
                              aria-label={`Remove one ${tray.name}`}
                              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#2C1810] hover:bg-white"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-7 text-center text-xs font-bold text-[#2C1810]">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => adjustTrayCount(tray.id, 1)}
                              aria-label={`Add one ${tray.name}`}
                              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#2C1810] hover:bg-white"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Flavors, Finish & Theme Colors */}
            <div className="rounded-[2rem] border border-[#C89B54]/30 bg-[#FFFDF9] p-5 shadow-patisserie sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#966B2B]">
                3 · Flavor Profiles, Finish &amp; Theme Colors
              </p>

              {/* Multi-select Flavor Pills */}
              <div className="mt-3.5">
                <p className="text-xs font-semibold text-[#4A2B1F]">
                  Select up to 3 Flavors (for layered sponges or multi-tier pairing)
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {FLAVOR_PROFILE_OPTIONS.map((flavor) => {
                    const active =
                      activeCustomDraft.flavorProfiles.includes(flavor);
                    return (
                      <button
                        key={flavor}
                        type="button"
                        onClick={() => toggleFlavor(flavor)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[#2C1810] text-[#FAF5EE] shadow-xs'
                            : 'border border-[#C89B54]/30 bg-[#FAF5EE]/70 text-[#5C3D30] hover:border-[#A83B57]'
                        }`}
                      >
                        {active && <Check className="h-3 w-3 text-[#E6C587]" />}
                        <span>{flavor}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cake Finishing Style */}
              {breakdown.cakeBaseGhs > 0 && (
                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#4A2B1F]">
                    Cake Finish &amp; Topper Styling
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {FINISH_OPTIONS.map((finish) => {
                      const selected =
                        finish.id === activeCustomDraft.finishOptionId;
                      return (
                        <button
                          key={finish.id}
                          type="button"
                          onClick={() =>
                            updateActiveCustomDraft({
                              finishOptionId: finish.id,
                            })
                          }
                          className={`cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                            selected
                              ? 'border-[#A83B57] bg-[#F7E0E6]/45'
                              : 'border-[#C89B54]/28 bg-[#FAF5EE]/60 hover:border-[#C89B54]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#2C1810]">
                              {finish.label}
                            </span>
                            <span className="text-[11px] font-bold text-[#966B2B]">
                              {finish.priceGhs === 0
                                ? 'Included'
                                : `+${formatGhsCompact(finish.priceGhs)}`}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#6B4A3D]">
                            {finish.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Color Swatches */}
              <div className="mt-5">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#4A2B1F]">
                  <Palette className="h-3.5 w-3.5 text-[#A83B57]" />
                  Theme Color Palette
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {THEME_COLOR_SWATCHES.map((palette) => {
                    const selected =
                      activeCustomDraft.colorTheme === palette.name;
                    return (
                      <button
                        key={palette.name}
                        type="button"
                        onClick={() =>
                          updateActiveCustomDraft({ colorTheme: palette.name })
                        }
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all ${
                          selected
                            ? 'border-[#A83B57] bg-[#FFFDF9] font-semibold text-[#2C1810] ring-1 ring-[#A83B57]/30'
                            : 'border-[#C89B54]/25 bg-[#FAF5EE]/55 text-[#5C3D30] hover:border-[#C89B54]'
                        }`}
                      >
                        <span className="flex shrink-0 -space-x-1">
                          {palette.swatches.map((hex) => (
                            <span
                              key={hex}
                              style={{ backgroundColor: hex }}
                              className="h-4 w-4 rounded-full border border-[#2C1810]/20"
                            />
                          ))}
                        </span>
                        <span className="truncate">{palette.name}</span>
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={activeCustomDraft.colorTheme}
                  onChange={(e) =>
                    updateActiveCustomDraft({ colorTheme: e.target.value })
                  }
                  placeholder="Or type custom theme colors (e.g. Burgundy, Rose Gold & Cream)"
                  className="mt-2.5 w-full rounded-xl border border-[#C89B54]/30 bg-[#FAF5EE]/65 px-3.5 py-2 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* 4. Topper / Inscription, Guest Count, Date & Pickup/Delivery */}
            <div className="rounded-[2rem] border border-[#C89B54]/30 bg-[#FFFDF9] p-5 shadow-patisserie sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#966B2B]">
                4 · Topper Text, Date, Guests &amp; Adenta / Accra Fulfillment
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cfg-celebrant"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]"
                  >
                    {activeOccasion.detailLabel}
                  </label>
                  <input
                    id="cfg-celebrant"
                    type="text"
                    value={activeCustomDraft.celebrantOrDetails}
                    onChange={(e) =>
                      updateActiveCustomDraft({
                        celebrantOrDetails: e.target.value,
                      })
                    }
                    placeholder={activeOccasion.detailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-[#C89B54]/35 bg-[#FAF5EE]/65 px-3.5 py-2.5 text-sm text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cfg-inscription"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]"
                  >
                    Custom Topper / Inscription Text
                  </label>
                  <input
                    id="cfg-inscription"
                    type="text"
                    value={activeCustomDraft.inscriptionText}
                    onChange={(e) =>
                      updateActiveCustomDraft({
                        inscriptionText: e.target.value,
                      })
                    }
                    placeholder={activeOccasion.inscriptionPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-[#C89B54]/35 bg-[#FAF5EE]/65 px-3.5 py-2.5 text-sm text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cfg-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]"
                  >
                    Event Date
                  </label>
                  <input
                    id="cfg-date"
                    type="date"
                    value={activeCustomDraft.eventDate}
                    onChange={(e) =>
                      updateActiveCustomDraft({ eventDate: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#C89B54]/35 bg-[#FAF5EE]/65 px-3.5 py-2.5 text-sm text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cfg-guests"
                    className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]"
                  >
                    <span>Guest Count</span>
                    <span className="font-bold text-[#A83B57]">
                      {activeCustomDraft.guestCount} guests
                    </span>
                  </label>
                  <input
                    id="cfg-guests"
                    type="range"
                    min={10}
                    max={350}
                    step={5}
                    value={activeCustomDraft.guestCount}
                    onChange={(e) =>
                      updateActiveCustomDraft({
                        guestCount: Number(e.target.value),
                      })
                    }
                    className="mt-3.5 w-full accent-[#A83B57]"
                  />
                </div>

                {/* Pickup vs Accra Delivery Toggle */}
                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]">
                    Pickup or Accra Delivery Zone
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveCustomDraft({
                          fulfillment: 'pickup',
                          deliveryZoneId: 'pickup-adenta',
                        })
                      }
                      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                        activeCustomDraft.fulfillment === 'pickup'
                          ? 'border-[#A83B57] bg-[#F7E0E6]/60 text-[#A83B57]'
                          : 'border-[#C89B54]/30 bg-[#FAF5EE]/60 text-[#5C3D30]'
                      }`}
                    >
                      <Store className="h-4 w-4" />
                      <span>Adenta Pickup (FREE)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveCustomDraft({
                          fulfillment: 'delivery',
                          deliveryZoneId:
                            activeCustomDraft.deliveryZoneId === 'pickup-adenta'
                              ? 'adenta-madina'
                              : activeCustomDraft.deliveryZoneId,
                        })
                      }
                      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                        activeCustomDraft.fulfillment === 'delivery'
                          ? 'border-[#A83B57] bg-[#F7E0E6]/60 text-[#A83B57]'
                          : 'border-[#C89B54]/30 bg-[#FAF5EE]/60 text-[#5C3D30]'
                      }`}
                    >
                      <Truck className="h-4 w-4" />
                      <span>Accra Delivery</span>
                    </button>
                  </div>

                  {activeCustomDraft.fulfillment === 'delivery' && (
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <select
                        value={activeCustomDraft.deliveryZoneId}
                        onChange={(e) =>
                          updateActiveCustomDraft({
                            deliveryZoneId: e.target.value as DeliveryZoneId,
                          })
                        }
                        aria-label="Select Accra delivery zone"
                        className="rounded-xl border border-[#C89B54]/35 bg-[#FAF5EE]/65 px-3.5 py-2.5 text-xs font-medium text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                      >
                        {DELIVERY_ZONES.filter(
                          (z) => z.id !== 'pickup-adenta'
                        ).map((zone) => (
                          <option key={zone.id} value={zone.id}>
                            {zone.label} — {formatGhsCompact(zone.feeGhs)}
                          </option>
                        ))}
                      </select>

                      <input
                        type="text"
                        value={activeCustomDraft.deliveryAddress}
                        onChange={(e) =>
                          updateActiveCustomDraft({
                            deliveryAddress: e.target.value,
                          })
                        }
                        placeholder="Venue / Street / GhanaPost GPS"
                        className="rounded-xl border border-[#C89B54]/35 bg-[#FAF5EE]/65 px-3.5 py-2.5 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Client Contact & Extra Notes */}
                <div>
                  <label
                    htmlFor="cfg-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]"
                  >
                    Your Name
                  </label>
                  <input
                    id="cfg-name"
                    type="text"
                    value={activeCustomDraft.customerName}
                    onChange={(e) =>
                      updateActiveCustomDraft({ customerName: e.target.value })
                    }
                    placeholder="e.g. Akosua Mensah"
                    className="mt-1.5 w-full rounded-xl border border-[#C89B54]/35 bg-[#FAF5EE]/65 px-3.5 py-2.5 text-sm text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cfg-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="cfg-phone"
                    type="tel"
                    value={activeCustomDraft.phone}
                    onChange={(e) =>
                      updateActiveCustomDraft({ phone: e.target.value })
                    }
                    placeholder="e.g. 024 000 0000"
                    className="mt-1.5 w-full rounded-xl border border-[#C89B54]/35 bg-[#FAF5EE]/65 px-3.5 py-2.5 text-sm text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="cfg-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]"
                  >
                    Dietary, Reference Style or Venue Setup Notes
                  </label>
                  <textarea
                    id="cfg-notes"
                    rows={2}
                    value={activeCustomDraft.notes}
                    onChange={(e) =>
                      updateActiveCustomDraft({ notes: e.target.value })
                    }
                    placeholder="Eggless/less-sugar requests, school crest attachment reminder, or reception table styling..."
                    className="mt-1.5 w-full rounded-xl border border-[#C89B54]/35 bg-[#FAF5EE]/65 px-3.5 py-2 text-sm text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Live 3D GH₵ Pricing Breakdown + Saved Requests */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Tilt3DCard
                maxTilt={5}
                scale={1.008}
                className="rounded-[2rem] border border-[#C89B54]/45 bg-gradient-to-br from-[#2C1810] via-[#3C2217] to-[#23120C] p-6 text-[#FAF5EE] shadow-patisserie"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6C587]/16 px-3 py-1 text-[11px] font-semibold text-[#E6C587]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Live GH₵ Breakdown
                  </span>
                  <span className="text-xs font-medium text-[#EED0C2]/80">
                    ~{formatGhsCompact(breakdown.costPerGuestGhs)} / guest
                  </span>
                </div>

                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display text-3xl font-bold leading-tight">
                      {activeCustomDraft.eventType}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#EED0C2]/80">
                      {activeCustomDraft.celebrantOrDetails.trim() ||
                        'Personalized by Jovisha Kitchen'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-[#E6C587]">
                      Est. Total
                    </p>
                    <p className="font-display text-3xl font-bold text-[#E6C587]">
                      {formatGhsCompact(breakdown.grandTotalGhs)}
                    </p>
                  </div>
                </div>

                {/* Serving Coverage Meter */}
                <div className="mt-4 rounded-2xl bg-[#1D0F0A]/65 p-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5 text-[#EED0C2]/80">
                      <Users className="h-3.5 w-3.5 text-[#C89B54]" />
                      Serving Coverage ({breakdown.estimatedServings} vs{' '}
                      {activeCustomDraft.guestCount} guests)
                    </span>
                    <span
                      className={`font-bold ${
                        coverageRatio >= 85
                          ? 'text-[#7EE0A5]'
                          : 'text-[#E6C587]'
                      }`}
                    >
                      {Math.min(100, coverageRatio)}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#FAF5EE]/15">
                    <div
                      style={{ width: `${Math.min(100, coverageRatio)}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        coverageRatio >= 85 ? 'bg-[#56C282]' : 'bg-[#E6C587]'
                      }`}
                    />
                  </div>
                </div>

                {/* Itemized GH₵ Lines */}
                <dl className="mt-4 space-y-2 border-t border-[#E6C587]/20 pt-4 text-xs">
                  {breakdown.cakeBaseGhs > 0 && (
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-[#EED0C2]/85">
                        {breakdown.cakeOption.label}
                      </dt>
                      <dd className="shrink-0 font-semibold text-[#FAF5EE]">
                        {formatGhs(breakdown.cakeBaseGhs)}
                      </dd>
                    </div>
                  )}

                  {breakdown.cakeBaseGhs > 0 && (
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-[#EED0C2]/75">
                        Finish: {breakdown.finishOption.label}
                      </dt>
                      <dd className="shrink-0 font-semibold text-[#E6C587]">
                        {breakdown.finishSurchargeGhs === 0
                          ? 'Included'
                          : `+${formatGhs(breakdown.finishSurchargeGhs)}`}
                      </dd>
                    </div>
                  )}

                  {breakdown.trayLines.map((line) => (
                    <div
                      key={line.tray.id}
                      className="flex items-start justify-between gap-3"
                    >
                      <dt className="text-[#EED0C2]/85">
                        {line.quantity}× {line.tray.name}
                      </dt>
                      <dd className="shrink-0 font-semibold text-[#FAF5EE]">
                        {formatGhs(line.lineTotalGhs)}
                      </dd>
                    </div>
                  ))}

                  {!breakdown.hasAnySelection && (
                    <p className="rounded-xl bg-[#A83B57]/25 px-3 py-2 text-[11px] text-[#F7E0E6]">
                      Select a cake tier or add at least one catering tray to
                      calculate your quote.
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-3 border-t border-[#E6C587]/15 pt-2">
                    <dt className="text-[#EED0C2]/75">
                      {activeCustomDraft.fulfillment === 'pickup'
                        ? 'Adenta Kitchen Pickup'
                        : selectedZone.label}
                    </dt>
                    <dd className="shrink-0 font-semibold text-[#FAF5EE]">
                      {breakdown.deliveryFeeGhs === 0
                        ? 'FREE'
                        : formatGhs(breakdown.deliveryFeeGhs)}
                    </dd>
                  </div>

                  {activeCustomDraft.eventDate && (
                    <div className="flex items-center justify-between gap-3 text-[11px] text-[#EED0C2]/70">
                      <dt className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#C89B54]" />
                        Event Date
                      </dt>
                      <dd className="font-semibold text-[#FAF5EE]">
                        {activeCustomDraft.eventDate}
                      </dd>
                    </div>
                  )}

                  {activeCustomDraft.inscriptionText.trim() && (
                    <div className="rounded-xl bg-[#FAF5EE]/8 px-3 py-2 text-[11px] text-[#E6C587]">
                      Topper / Inscription:{' '}
                      <span className="italic text-[#FAF5EE]">
                        &ldquo;{activeCustomDraft.inscriptionText.trim()}&rdquo;
                      </span>
                    </div>
                  )}
                </dl>

                {/* Primary Phase 3 Actions */}
                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    disabled={!breakdown.hasAnySelection}
                    onClick={handleAddCustomOrderToBag}
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold shadow-lg transition-all disabled:cursor-not-allowed disabled:opacity-45 ${
                      justAddedCustom
                        ? 'bg-[#2E7D4F] text-white'
                        : 'bg-[#FAF5EE] text-[#2C1810] hover:bg-[#E6C587]'
                    }`}
                  >
                    {justAddedCustom ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added Custom Order to Bag!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4 text-[#A83B57]" />
                        <span>
                          Add Custom Order to Bag ·{' '}
                          {formatGhsCompact(breakdown.itemsSubtotalGhs)}
                        </span>
                      </>
                    )}
                  </button>

                  {justAddedCustom && (
                    <button
                      type="button"
                      onClick={() => setIsBagOpen(true)}
                      className="animate-fade-up w-full cursor-pointer rounded-full bg-[#2E7D4F]/30 py-2 text-xs font-semibold text-[#9AF0BA] ring-1 ring-[#56C282]/45 hover:bg-[#2E7D4F]/45"
                    >
                      Open 3D Bag &amp; WhatsApp Checkout →
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={!breakdown.hasAnySelection}
                    onClick={handleSendWhatsAppQuote}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#A83B57] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#C65370] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Bespoke Quote via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => saveCustomRequest('Draft Saved')}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#E6C587]/30 py-2.5 text-xs font-semibold text-[#E6C587] transition-colors hover:bg-[#E6C587]/12"
                  >
                    <BookmarkPlus className="h-3.5 w-3.5" />
                    <span>Save Custom Request Draft Locally</span>
                  </button>
                </div>
              </Tilt3DCard>

              {/* Saved Custom Requests List */}
              <div className="mt-6 rounded-[2rem] border border-[#C89B54]/30 bg-[#FFFDF9] p-5 shadow-xs sm:p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold text-[#2C1810]">
                    Saved Custom Briefs
                  </h3>
                  <span className="rounded-full bg-[#F7E0E6] px-2.5 py-0.5 text-xs font-bold text-[#A83B57]">
                    {savedCustomRequests.length}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#725042]">
                  Persisted in your browser&apos;s localStorage across visits.
                </p>

                {savedCustomRequests.length === 0 ? (
                  <div className="mt-4 rounded-2xl border border-dashed border-[#C89B54]/45 bg-[#FAF5EE]/60 p-5 text-center text-xs text-[#6B4A3D]">
                    No saved bespoke quotes yet. Configure your event package
                    above and add to bag or save locally.
                  </div>
                ) : (
                  <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
                    {savedCustomRequests.map((req) => {
                      const reqBreakdown = calculateCustomOrderBreakdown(req);
                      const refItem = products.find(
                        (p) => p.id === req.referenceProductId
                      );
                      const waUrl = createWhatsAppUrl(
                        buildWhatsAppCustomRequestMessage(
                          req,
                          {
                            cakeLabel: reqBreakdown.cakeOption.label,
                            cakeBaseGhs: reqBreakdown.cakeBaseGhs,
                            finishLabel: reqBreakdown.finishOption.label,
                            finishSurchargeGhs: reqBreakdown.finishSurchargeGhs,
                            traySummaryLines: reqBreakdown.trayLines.map(
                              (l) =>
                                `${l.quantity}× ${l.tray.name} — ${formatGhs(
                                  l.lineTotalGhs
                                )}`
                            ),
                            itemsSubtotalGhs: reqBreakdown.itemsSubtotalGhs,
                            deliveryFeeGhs: reqBreakdown.deliveryFeeGhs,
                            grandTotalGhs: reqBreakdown.grandTotalGhs,
                          },
                          refItem?.name
                        )
                      );

                      return (
                        <li
                          key={req.id}
                          className="rounded-2xl border border-[#C89B54]/25 bg-[#FAF5EE]/75 p-3.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFDF9] px-2 py-0.5 text-[10px] font-semibold text-[#966B2B] ring-1 ring-[#C89B54]/30">
                                <CheckCircle2 className="h-3 w-3 text-[#A83B57]" />
                                {req.status}
                              </span>
                              <p className="mt-1 text-sm font-bold text-[#2C1810]">
                                {req.eventType}
                                {req.celebrantOrDetails
                                  ? ` · ${req.celebrantOrDetails}`
                                  : ''}
                              </p>
                              <p className="text-xs text-[#624336]">
                                {req.guestCount} guests ·{' '}
                                <strong className="text-[#966B2B]">
                                  {formatGhsCompact(reqBreakdown.grandTotalGhs)}
                                </strong>{' '}
                                · {formatShortDateTime(req.updatedAt)}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => deleteCustomRequest(req.id)}
                              aria-label="Delete saved request"
                              className="cursor-pointer rounded-full p-1.5 text-[#725042] transition-colors hover:bg-[#F7E0E6] hover:text-[#A83B57]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateActiveCustomDraft({
                                  customerName: req.customerName,
                                  phone: req.phone,
                                  eventType: req.eventType,
                                  fulfillment: req.fulfillment,
                                  deliveryZoneId: req.deliveryZoneId,
                                  deliveryAddress: req.deliveryAddress,
                                  eventDate: req.eventDate,
                                  guestCount: req.guestCount,
                                  cakeTierId: req.cakeTierId,
                                  cateringTrays: req.cateringTrays,
                                  flavorProfiles: req.flavorProfiles,
                                  finishOptionId: req.finishOptionId,
                                  colorTheme: req.colorTheme,
                                  inscriptionText: req.inscriptionText,
                                  celebrantOrDetails: req.celebrantOrDetails,
                                  referenceProductId: req.referenceProductId,
                                  notes: req.notes,
                                })
                              }
                              className="cursor-pointer rounded-full bg-[#FFFDF9] px-3 py-1 text-[11px] font-semibold text-[#2C1810] ring-1 ring-[#C89B54]/35 hover:bg-[#2C1810] hover:text-[#FAF5EE]"
                            >
                              Load
                            </button>

                            <button
                              type="button"
                              onClick={() => addCustomOrderToBag(req)}
                              className="cursor-pointer rounded-full bg-[#2C1810] px-3 py-1 text-[11px] font-semibold text-[#FAF5EE] hover:bg-[#43251A]"
                            >
                              + Add to Bag
                            </button>

                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => markCustomRequestSent(req.id)}
                              className="inline-flex items-center gap-1 rounded-full bg-[#A83B57] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#C65370]"
                            >
                              <MessageCircle className="h-3 w-3" />
                              WhatsApp
                            </a>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
