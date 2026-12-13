import {
  CalendarClock,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import {
  createWhatsAppUrl,
  DELIVERY_ZONES,
  formatGhsCompact,
} from '../utils/format';
import { Tilt3DCard } from './Tilt3DCard';

const LEAD_TIME_CARDS = [
  {
    title: 'Parfaits, Loaves & Pastry Boxes',
    window: 'Same-Day – 24 Hours',
    details:
      'Chilled cake parfait cups, gourmet bakery loaves, shortbread boxes, and boxes of 12 meat pies can often be prepared same-day when ordered before 11:00 AM.',
    badge: 'Quick Turnaround',
  },
  {
    title: 'Custom Birthday & Event Cakes',
    window: '48 – 72 Hours Advance Notice',
    details:
      'Character cakes, unicorn edible prints, milestone gold-topper cakes, and Graduation 2025 school crest sheet cakes require 2–3 days for baking, chilling, and detailed piping.',
    badge: 'Recommended Notice',
  },
  {
    title: 'Wedding & Multi-Tier Tasting Inquiries',
    window: '2 – 6 Weeks Advance Notice',
    details:
      'For 2-tier, 3-tier, and 4-tier bridal or traditional engagement centerpieces, message us early to schedule a tasting box and lock your reception date.',
    badge: 'Bridal Consultation',
  },
];

const PAYMENT_STEPS = [
  {
    step: '01',
    title: 'Build Your Bag or Bespoke Brief',
    detail:
      'Select sizes in GH₵, add inscriptions, or configure cake tiers & pastry trays — everything auto-saves in your browser.',
  },
  {
    step: '02',
    title: 'Send Order Receipt on WhatsApp',
    detail:
      'Tap Complete Order on WhatsApp to send your itemized GH₵ summary directly to 024 652 1157 for instant slot confirmation.',
  },
  {
    step: '03',
    title: 'Confirm With Mobile Money (MoMo)',
    detail:
      'Once we confirm your date, send a 50% MoMo deposit (or full payment for same-day treats) to lock baking. Balance is settled before dispatch or at Adenta pickup.',
  },
];

export function OrderingGuideSection() {
  const weddingTastingUrl = createWhatsAppUrl(
    'Hello Jovisha Catering Services! I would like to inquire about a Wedding & Tiered Cake tasting box and date availability in Accra.'
  );

  return (
    <section
      id="ordering-guide"
      className="relative border-t border-[#C89B54]/20 bg-[#FAF5EE] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A83B57]">
              <CalendarClock className="h-3.5 w-3.5 text-[#C89B54]" />
              Ordering, Lead Times &amp; Accra Delivery Guide
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-[#2C1810] sm:text-5xl">
              Simple Ordering From Adenta to Anywhere in Accra
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C3D30] sm:text-base">
              Clear notice windows, transparent Ghanaian Cedi delivery rates,
              free Adenta kitchen pickup, and quick Mobile Money confirmation on
              WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={weddingTastingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#A83B57] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#C65370]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Book Wedding Tasting</span>
            </a>
            <a
              href="tel:+233246521157"
              className="inline-flex items-center gap-2 rounded-full border border-[#C89B54]/45 bg-[#FFFDF9] px-4 py-2.5 text-xs font-semibold text-[#2C1810] transition-colors hover:border-[#A83B57] hover:text-[#A83B57]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C89B54]" />
              <span>Call 024 652 1157</span>
            </a>
          </div>
        </div>

        {/* Row 1: Advance Notice & Wedding Tasting Lead Times */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {LEAD_TIME_CARDS.map((card) => (
            <Tilt3DCard
              key={card.title}
              maxTilt={5}
              scale={1.012}
              className="h-full rounded-[1.75rem] border border-[#C89B54]/30 bg-[#FFFDF9] p-6 shadow-patisserie"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7E0E6]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A83B57]">
                  <Clock className="h-3 w-3" />
                  {card.badge}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#2C1810]">
                {card.title}
              </h3>
              <p className="mt-1 text-sm font-bold text-[#966B2B]">
                {card.window}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#624336] sm:text-sm">
                {card.details}
              </p>
            </Tilt3DCard>
          ))}
        </div>

        {/* Row 2: Adenta Pickup & Accra Delivery Zones + Mobile Money Confirmation */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Adenta Pickup & Accra Delivery Zones Table */}
          <div className="rounded-[2rem] border border-[#C89B54]/32 bg-[#FFFDF9] p-6 shadow-patisserie lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C89B54]/20 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F3E2D8] text-[#A83B57]">
                  <Truck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#2C1810]">
                    Adenta Pickup &amp; Accra Delivery Zones
                  </h3>
                  <p className="text-xs text-[#725042]">
                    Careful flat-bed dispatch to keep buttercream &amp; tiers
                    pristine
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF7F0] px-3 py-1 text-[11px] font-semibold text-[#1E5636]">
                <Store className="h-3.5 w-3.5" />
                Adenta Pickup: FREE
              </span>
            </div>

            <div className="mt-4 divide-y divide-[#C89B54]/18">
              {DELIVERY_ZONES.map((zone) => (
                <div
                  key={zone.id}
                  className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#2C1810]">
                      {zone.label}
                    </p>
                    <p className="text-xs text-[#725042]">{zone.etaLabel}</p>
                  </div>
                  <span
                    className={`self-start rounded-full px-3 py-1 text-xs font-bold sm:self-auto ${
                      zone.feeGhs === 0
                        ? 'bg-[#EBF7F0] text-[#1E5636]'
                        : 'bg-[#FAF5EE] text-[#966B2B] ring-1 ring-[#C89B54]/30'
                    }`}
                  >
                    {zone.feeGhs === 0
                      ? 'FREE'
                      : formatGhsCompact(zone.feeGhs)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Money & WhatsApp Deposit Confirmation */}
          <div className="flex flex-col justify-between rounded-[2rem] border border-[#C89B54]/40 bg-gradient-to-br from-[#2C1810] via-[#3B2117] to-[#23120C] p-6 text-[#FAF5EE] shadow-patisserie lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E6C587]/18 text-[#E6C587]">
                  <Smartphone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#FAF5EE]">
                    Mobile Money &amp; WhatsApp Confirmation
                  </h3>
                  <p className="text-xs text-[#EED0C2]/80">
                    Fast, personal verification — no online card risk
                  </p>
                </div>
              </div>

              <ol className="mt-5 space-y-4">
                {PAYMENT_STEPS.map((item) => (
                  <li key={item.step} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#A83B57] text-[11px] font-bold text-white">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#FAF5EE]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#EED0C2]/80">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5 rounded-2xl border border-[#E6C587]/22 bg-[#1D0F0A]/65 p-3.5 text-xs text-[#EED0C2]/85">
                <p className="flex items-center gap-1.5 font-semibold text-[#E6C587]">
                  <UtensilsCrossed className="h-3.5 w-3.5" />
                  Large Event &amp; Wedding Bookings
                </p>
                <p className="mt-1 leading-relaxed">
                  Custom tiered cakes and 50+ piece catering trays are secured
                  with a 50% Mobile Money deposit upon WhatsApp confirmation.
                  Final setup details are confirmed 48 hours prior.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#A83B57] px-4 py-3 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#C65370]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp 024 652 1157</span>
              </a>
              <a
                href="#custom-studio"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E6C587]/40 px-4 py-3 text-xs font-semibold text-[#E6C587] transition-colors hover:bg-[#E6C587]/12"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Start Brief</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
