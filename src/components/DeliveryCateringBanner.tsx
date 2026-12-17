import { ArrowRight, Clock, MapPin, MessageCircle, Truck } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';

interface DeliveryCateringBannerProps {
  onOpenCustom: () => void;
}

export function DeliveryCateringBanner({
  onOpenCustom,
}: DeliveryCateringBannerProps) {
  return (
    <section id="ordering-guide" className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#C89B54]/40 bg-[#2C1810] px-6 py-10 text-white shadow-patisserie sm:px-10 sm:py-12">
          {/* Warm champagne-gold radial sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(200, 155, 84, 0.34) 0%, transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-60 w-60 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(168, 59, 87, 0.25) 0%, transparent 72%)',
            }}
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C587]">
                Adenta Pickup · Accra Delivery · Event Catering
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
                Planning a Birthday, Wedding or Office Event?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#DCEEFB]/90 sm:text-base">
                Free pickup in Adenta, Accra, reliable Greater Accra delivery
                from GH₵ 45, and quick Mobile Money confirmation straight on
                WhatsApp.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#E6C587]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  Adenta Pickup: FREE
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5" />
                  Accra Delivery: GH₵ 45 – 110
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  48 hrs Cakes · 2–6 wks Weddings
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#A83B57] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#C65370]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp 024 6521157</span>
              </a>

              <button
                type="button"
                onClick={onOpenCustom}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E6C587]/45 bg-white/10 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-[#E6C587] backdrop-blur-md transition-all hover:bg-[#E6C587] hover:text-[#2C1810]"
              >
                <span>Custom Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
