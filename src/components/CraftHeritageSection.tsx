import {
  ArrowRight,
  Award,
  Cake,
  ChefHat,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { Tilt3DCard } from './Tilt3DCard';
import type { ProductCategory } from '../types/store';

interface CraftHeritageSectionProps {
  onJumpToCategory: (category: ProductCategory) => void;
}

const CRAFT_SPECIALTIES: {
  title: string;
  summary: string;
  category: ProductCategory;
  tag: string;
}[] = [
  {
    title: 'Handcrafted Celebration Cakes',
    summary:
      'Hand-piped buttercream themes, personalized edible photo prints, and joyful milestone centerpieces tailored to every name and age.',
    category: 'celebration-birthday',
    tag: '48 hrs notice',
  },
  {
    title: 'Wedding & Tiered Showpieces',
    summary:
      'Structurally doweled 2-tier to 4-tier bridal and traditional engagement cakes engineered for Accra’s climate with timeless gold & floral styling.',
    category: 'wedding-tiered',
    tag: '2 – 6 weeks',
  },
  {
    title: 'Gourmet Bakery Loaf Cakes',
    summary:
      'Moist Red Velvet, Dark Chocolate Fudge, Vanilla Marble, and Banana Spice loaves baked fresh daily in sealed clear-dome tins.',
    category: 'loaves-parfaits',
    tag: 'Baked daily',
  },
  {
    title: 'Chilled Cake Parfait Cups',
    summary:
      'Decadent layered sponge, whipped chantilly cream, and fresh fruit trifles chilled in dome cups for grab-and-go treats and dessert tables.',
    category: 'loaves-parfaits',
    tag: 'Same-day ready',
  },
  {
    title: 'Golden Ghanaian Pastries & Cookies',
    summary:
      'Flaky egg-washed Ghanaian meat pies with spiced minced beef, swirled butter rosettes, and crunchy baked shortbread boxes.',
    category: 'pastries-cookies',
    tag: 'Party trays',
  },
];

export function CraftHeritageSection({
  onJumpToCategory,
}: CraftHeritageSectionProps) {
  return (
    <section
      id="our-craft"
      className="relative overflow-hidden bg-gradient-to-b from-[#DCEEFB]/65 via-[#EDF6FD]/55 to-[#DCEEFB]/65 py-16 sm:py-22"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-16 h-80 w-80 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 155, 84, 0.24) 0%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-[#C6E2F7]/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Story & Heritage Pillars */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A83B57]">
              <ChefHat className="h-3.5 w-3.5 text-[#C89B54]" />
              Our Craft &amp; Heritage · Adenta, Accra
            </p>

            <h2 className="mt-2.5 font-display text-4xl font-bold leading-[1.08] text-[#2C1810] sm:text-5xl">
              Baked With Ghanaian Warmth, Finished Like Fine Patisserie.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#5C3D30] sm:text-base">
              Born in the heart of{' '}
              <strong className="font-semibold text-[#2C1810]">
                Adenta, Accra
              </strong>
              , <strong className="font-semibold text-[#2C1810]">{BRAND_INFO.name}</strong>{' '}
              blends treasured Ghanaian home-baking generosity with modern
              cake artistry. Every sponge is whipped in small batches using rich
              butter, fragrant cocoa, and crisp seasonal toppings — never
              mass-produced, never rushed.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#5C3D30] sm:text-base">
              Whether we are glazing a catering tray of golden meat pies for an
              office brunch, sealing chilled cake parfait cups for a family
              Sunday, or sculpting a multi-tier bridal centerpiece, our promise
              is consistent: unmistakable flavor, spotless presentation, and
              dependable Accra delivery.
            </p>

            {/* 3 Craft Trust Badges */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#C6E2F7] bg-[#FFFFFF]/95 p-3.5 shadow-xs">
                <Award className="h-5 w-5 text-[#C89B54]" />
                <p className="mt-2 text-xs font-bold text-[#2C1810]">
                  Small-Batch Scratch Baking
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#6B4A3D]">
                  Freshly baked to order in our Adenta kitchen for peak crumb
                  moisture.
                </p>
              </div>

              <div className="rounded-2xl border border-[#C6E2F7] bg-[#FFFFFF]/95 p-3.5 shadow-xs">
                <ShieldCheck className="h-5 w-5 text-[#A83B57]" />
                <p className="mt-2 text-xs font-bold text-[#2C1810]">
                  Climate-Ready Frosting
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#6B4A3D]">
                  Balanced buttercream &amp; satin fondant stability for warm
                  Accra venues.
                </p>
              </div>

              <div className="rounded-2xl border border-[#C6E2F7] bg-[#FFFFFF]/95 p-3.5 shadow-xs">
                <HeartHandshake className="h-5 w-5 text-[#966B2B]" />
                <p className="mt-2 text-xs font-bold text-[#2C1810]">
                  Personal WhatsApp Care
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#6B4A3D]">
                  Direct baker communication from first sketch to final delivery
                  photo.
                </p>
              </div>
            </div>
          </div>

          {/* Right 3D Editorial Collage */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                <Tilt3DCard
                  maxTilt={6}
                  scale={1.015}
                  className="overflow-hidden rounded-[1.6rem] border border-[#C6E2F7] bg-[#FFFFFF] p-2 shadow-patisserie"
                >
                  <div className="aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#DCEEFB]">
                    <img
                      src="/assets/cakes/happy-birthday-gold-topper-cake.jpeg"
                      alt="Handcrafted milestone celebration cake by Jovisha"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 px-1 text-[11px] font-semibold text-[#4A2B1F]">
                    Celebration &amp; Milestone Cakes
                  </p>
                </Tilt3DCard>

                <Tilt3DCard
                  maxTilt={6}
                  scale={1.015}
                  className="mt-6 overflow-hidden rounded-[1.6rem] border border-[#C6E2F7] bg-[#FFFFFF] p-2 shadow-patisserie"
                >
                  <div className="aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#DCEEFB]">
                    <img
                      src="/assets/pastries/golden-meat-pies-tray.jpeg"
                      alt="Oven-fresh golden Ghanaian meat pies on baking tray"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 px-1 text-[11px] font-semibold text-[#4A2B1F]">
                    Golden Ghanaian Pastries
                  </p>
                </Tilt3DCard>

                <Tilt3DCard
                  maxTilt={6}
                  scale={1.015}
                  className="-mt-4 overflow-hidden rounded-[1.6rem] border border-[#C6E2F7] bg-[#FFFFFF] p-2 shadow-patisserie"
                >
                  <div className="aspect-[4/3.6] overflow-hidden rounded-2xl bg-[#DCEEFB]">
                    <img
                      src="/assets/cakes/assorted-loaf-cakes-tray.jpeg"
                      alt="Assorted red velvet, chocolate, and marble bakery loaf cakes"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 px-1 text-[11px] font-semibold text-[#4A2B1F]">
                    Gourmet Loaf Cakes
                  </p>
                </Tilt3DCard>

                <Tilt3DCard
                  maxTilt={6}
                  scale={1.015}
                  className="overflow-hidden rounded-[1.6rem] border border-[#C6E2F7] bg-[#FFFFFF] p-2 shadow-patisserie"
                >
                  <div className="aspect-[4/3.6] overflow-hidden rounded-2xl bg-[#DCEEFB]">
                    <img
                      src="/assets/desserts/vanilla-fruit-cake-parfait-cup.jpeg"
                      alt="Chilled vanilla sponge and red grape parfait dessert cup"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 px-1 text-[11px] font-semibold text-[#4A2B1F]">
                    Chilled Parfait Cups
                  </p>
                </Tilt3DCard>
              </div>

              {/* Centered Crest Emblem Medallion */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#FFFFFF] bg-[#FFFFFF] shadow-gold-glow ring-2 ring-[#C89B54]/75">
                  <img
                    src={BRAND_INFO.logoSrc}
                    alt="Jovisha Catering Services pinkish-gold crest logo"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Signature Specialties Strip with Quick Category Jumps */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#966B2B]">
                <Sparkles className="h-3.5 w-3.5 text-[#A83B57]" />
                Five Pillars of the Jovisha Kitchen
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold text-[#2C1810]">
                What We Craft Every Week in Adenta
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B4A3D]">
              <MapPin className="h-3.5 w-3.5 text-[#C89B54]" />
              Adenta, Accra · Serving Greater Accra
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CRAFT_SPECIALTIES.map((specialty) => (
              <button
                key={specialty.title}
                type="button"
                onClick={() => onJumpToCategory(specialty.category)}
                className="group flex cursor-pointer flex-col rounded-3xl border border-[#C6E2F7] bg-[#FFFFFF] p-4 text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#A83B57]/55 hover:shadow-patisserie"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#DCEEFB] text-[#A83B57]">
                    <Cake className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-[#DCEEFB]/75 px-2.5 py-0.5 text-[10px] font-semibold text-[#966B2B] ring-1 ring-[#C6E2F7]">
                    {specialty.tag}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-xl font-bold leading-snug text-[#2C1810] group-hover:text-[#A83B57]">
                  {specialty.title}
                </h4>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#624336]">
                  {specialty.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#A83B57]">
                  <span>Browse Collection</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
