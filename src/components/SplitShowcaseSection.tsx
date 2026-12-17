import { ArrowRight, Check, MessageCircle, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { BRAND_INFO } from '../data/catalog';
import { useStore } from '../hooks/useStore';
import {
  CAKE_TIER_OPTIONS,
  calculateCustomOrderBreakdown,
  CUSTOM_EVENT_OCCASIONS,
} from '../data/customConfigurator';
import {
  buildWhatsAppCustomRequestMessage,
  createWhatsAppUrl,
  formatGhs,
  formatGhsCompact,
} from '../utils/format';
import { Tilt3DCard } from './Tilt3DCard';
import type { CustomEventType, ProductCategory } from '../types/store';

interface SplitShowcaseSectionProps {
  onJumpToCategory: (category: ProductCategory) => void;
}

export function SplitShowcaseSection({
  onJumpToCategory,
}: SplitShowcaseSectionProps) {
  const {
    activeCustomDraft,
    updateActiveCustomDraft,
    addCustomOrderToBag,
    saveCustomRequest,
    setIsBagOpen,
  } = useStore();

  const [justAdded, setJustAdded] = useState(false);
  const breakdown = calculateCustomOrderBreakdown(activeCustomDraft);

  const handleAddCustom = () => {
    const added = addCustomOrderToBag(activeCustomDraft);
    if (!added) return;
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2200);
  };

  const handleWhatsAppQuote = () => {
    const saved = saveCustomRequest('Sent to WhatsApp');
    const message = buildWhatsAppCustomRequestMessage(saved, {
      cakeLabel: breakdown.cakeOption.label,
      cakeBaseGhs: breakdown.cakeBaseGhs,
      finishLabel: breakdown.finishOption.label,
      finishSurchargeGhs: breakdown.finishSurchargeGhs,
      traySummaryLines: breakdown.trayLines.map(
        (l) => `${l.quantity}× ${l.tray.name} — ${formatGhs(l.lineTotalGhs)}`
      ),
      itemsSubtotalGhs: breakdown.itemsSubtotalGhs,
      deliveryFeeGhs: breakdown.deliveryFeeGhs,
      grandTotalGhs: breakdown.grandTotalGhs,
    });
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="custom-studio" className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clean Editorial Photography Pair */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <Tilt3DCard
              maxTilt={5}
              scale={1.012}
              className="col-span-7 overflow-hidden rounded-3xl border border-[#C6E2F7] bg-[#FFFFFF] p-2 shadow-patisserie"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-[#DCEEFB]">
                <img
                  src="/assets/cakes/wedding-royal-3-tier.jpeg"
                  alt="3-Tier Royal Traditional & White Wedding Cake by Jovisha"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Tilt3DCard>

            <div className="col-span-5 flex flex-col gap-4">
              <Tilt3DCard
                maxTilt={5}
                scale={1.012}
                className="flex-1 overflow-hidden rounded-3xl border border-[#C6E2F7] bg-[#FFFFFF] p-2 shadow-patisserie"
              >
                <div className="h-full min-h-36 overflow-hidden rounded-2xl bg-[#DCEEFB]">
                  <img
                    src="/assets/pastries/golden-meat-pies-tray.jpeg"
                    alt="Golden flaky Ghanaian meat pies catering tray"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Tilt3DCard>

              <Tilt3DCard
                maxTilt={5}
                scale={1.012}
                className="flex-1 overflow-hidden rounded-3xl border border-[#C6E2F7] bg-[#FFFFFF] p-2 shadow-patisserie"
              >
                <div className="h-full min-h-36 overflow-hidden rounded-2xl bg-[#DCEEFB]">
                  <img
                    src="/assets/cakes/wedding-grand-4-tier.jpeg"
                    alt="4-Tier Grand Champagne Cascade Wedding Cake"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Tilt3DCard>
            </div>
          </div>

          {/* Right Column: Concise Bespoke Cake & Catering Quick Configurator */}
          <div className="rounded-[2rem] border border-[#C6E2F7] bg-[#FFFFFF] p-6 shadow-patisserie sm:p-8 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#966B2B]">
              Bespoke Cakes &amp; Catering
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold leading-tight text-[#2C1810] sm:text-4xl">
              Crafted to Your Occasion in Adenta, Accra
            </h2>
            <p className="mt-2 text-sm text-[#5C3D30]">
              Choose your occasion, tier size, and custom inscription — add
              straight to your bag or message us directly on WhatsApp.
            </p>

            {/* Compact 4-Field Custom Selector (Auto-persisted in localStorage) */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="split-occasion"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#4A2B1F]"
                >
                  Occasion
                </label>
                <select
                  id="split-occasion"
                  value={activeCustomDraft.eventType}
                  onChange={(e) =>
                    updateActiveCustomDraft({
                      eventType: e.target.value as CustomEventType,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-[#C6E2F7] bg-[#DCEEFB]/45 px-3 py-2.5 text-xs font-medium text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                >
                  {CUSTOM_EVENT_OCCASIONS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="split-tier"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#4A2B1F]"
                >
                  Cake Tier / Package
                </label>
                <select
                  id="split-tier"
                  value={activeCustomDraft.cakeTierId}
                  onChange={(e) =>
                    updateActiveCustomDraft({ cakeTierId: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#C6E2F7] bg-[#DCEEFB]/45 px-3 py-2.5 text-xs font-medium text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                >
                  {CAKE_TIER_OPTIONS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {tier.shortLabel} ({formatGhsCompact(tier.priceGhs)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="split-date"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#4A2B1F]"
                >
                  Event Date
                </label>
                <input
                  id="split-date"
                  type="date"
                  value={activeCustomDraft.eventDate}
                  onChange={(e) =>
                    updateActiveCustomDraft({ eventDate: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#C6E2F7] bg-[#DCEEFB]/45 px-3 py-2.5 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="split-inscription"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#4A2B1F]"
                >
                  Topper / Inscription
                </label>
                <input
                  id="split-inscription"
                  type="text"
                  value={activeCustomDraft.inscriptionText}
                  onChange={(e) =>
                    updateActiveCustomDraft({ inscriptionText: e.target.value })
                  }
                  placeholder='e.g. "Happy 5th Birthday Nyra!"'
                  className="mt-1 w-full rounded-xl border border-[#C6E2F7] bg-[#DCEEFB]/45 px-3 py-2.5 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Live Estimate Strip */}
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#DCEEFB]/55 px-4 py-3 text-xs">
              <span className="font-medium text-[#4A2B1F]">
                Estimated Custom Package
              </span>
              <span className="font-display text-2xl font-bold text-[#2C1810]">
                {formatGhsCompact(breakdown.itemsSubtotalGhs)}
              </span>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleAddCustom}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-all ${
                  justAdded
                    ? 'bg-[#2E7D4F]'
                    : 'bg-[#2C1810] hover:bg-[#43251A]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4 text-[#E6C587]" />
                    <span>Add Custom Order</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppQuote}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#A83B57] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#C65370]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Quote</span>
              </button>
            </div>

            {justAdded && (
              <button
                type="button"
                onClick={() => setIsBagOpen(true)}
                className="mt-2.5 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#2E7D4F] hover:underline"
              >
                <span>Open Bag &amp; Checkout on WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-[#C6E2F7] pt-4 text-xs text-[#6B4A3D]">
              <span>Looking for 2–4 tier bridal cakes?</span>
              <button
                type="button"
                onClick={() => onJumpToCategory('wedding-tiered')}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#A83B57] hover:underline"
              >
                <span>View Wedding Tiers</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="sr-only">{BRAND_INFO.phoneDisplay}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
