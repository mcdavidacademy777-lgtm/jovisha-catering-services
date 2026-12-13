import {
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Image as ImageIcon,
  Layers,
  MapPin,
  MessageCircle,
  Play,
  Plus,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useCallback, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  BRAND_INFO,
  CATALOG_CATEGORIES,
  VIDEO_REELS,
} from '../data/catalog';
import { useStore } from '../hooks/useStore';
import { formatGhsCompact } from '../utils/format';
import { Tilt3DCard } from './Tilt3DCard';
import type { Product, ProductCategory } from '../types/store';

interface HeroStage3DProps {
  onInspectProduct: (product: Product) => void;
  onJumpToCategory: (category: ProductCategory) => void;
}

interface HeroFeatureSlot {
  productId: string;
  pillarLabel: string;
  dockLabel: string;
  accentPitch: string;
}

const HERO_FEATURE_SLOTS: HeroFeatureSlot[] = [
  {
    productId: 'cake-golden-milestone-citrus',
    pillarLabel: 'Celebration Cake',
    dockLabel: 'Celebration Cake',
    accentPitch: 'Gold Pearls & Citrus Crest',
  },
  {
    productId: 'cake-royal-princess-buttercream',
    pillarLabel: 'Birthday Cake',
    dockLabel: 'Birthday Cake',
    accentPitch: 'Lavender & Berry Ruffles',
  },
  {
    productId: 'cake-assorted-gourmet-loaves',
    pillarLabel: 'Loaf Cakes',
    dockLabel: 'Loaf Cakes',
    accentPitch: '4 Assorted Oven-Fresh Loaves',
  },
  {
    productId: 'dessert-chocolate-vanilla-parfait',
    pillarLabel: 'Parfait Cup',
    dockLabel: 'Parfait Cup',
    accentPitch: 'Chilled Layered Dome Cup',
  },
  {
    productId: 'pastry-ghanaian-meat-pies',
    pillarLabel: 'Savory Pastry Tray',
    dockLabel: 'Savory Pastry',
    accentPitch: 'Golden Flaky Meat Pies',
  },
];

export function HeroStage3D({
  onInspectProduct,
  onJumpToCategory,
}: HeroStage3DProps) {
  const { products, addToBag } = useStore();
  const stageRef = useRef<HTMLDivElement>(null);

  const featuredEntries = useMemo(() => {
    return HERO_FEATURE_SLOTS.map((slot) => {
      const product = products.find((item) => item.id === slot.productId);
      return product ? { ...slot, product } : null;
    }).filter((entry): entry is HeroFeatureSlot & { product: Product } =>
      Boolean(entry)
    );
  }, [products]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [heroMediaMode, setHeroMediaMode] = useState<'image' | 'video'>(
    'image'
  );
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const currentEntry = featuredEntries[activeIndex] ?? {
    productId: products[0]?.id ?? '',
    pillarLabel: 'Signature Bake',
    dockLabel: 'Signature',
    accentPitch: 'Handcrafted in Adenta',
    product: products[0],
  };

  const currentHero = currentEntry.product;
  const heroImage = currentHero?.media.find((m) => m.type === 'image');
  const heroVideo = currentHero?.media.find((m) => m.type === 'video');
  const effectiveMediaMode =
    heroMediaMode === 'video' && heroVideo ? 'video' : 'image';

  const ambientReel = VIDEO_REELS[0];

  const handleStageMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (
        typeof window !== 'undefined' &&
        (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
          window.matchMedia('(hover: none), (pointer: coarse)').matches)
      ) {
        return;
      }
      const node = stageRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      setParallax({ x: nx, y: ny });
    },
    []
  );

  const handleStageMouseLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 });
  }, []);

  const selectIndex = (nextIndex: number) => {
    const safeIdx =
      (nextIndex + featuredEntries.length) % featuredEntries.length;
    setActiveIndex(safeIdx);
    setHeroMediaMode('image');
  };

  const handleQuickAddHero = () => {
    if (!currentHero || !currentHero.variants[0]) return;
    addToBag(currentHero, currentHero.variants[0], 1);
    setQuickAddedId(currentHero.id);
    window.setTimeout(() => {
      setQuickAddedId((prev) => (prev === currentHero.id ? null : prev));
    }, 1500);
  };

  const categoryJumpItems = CATALOG_CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#C6E2F7] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Decorative atmospheric blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#FFFFFF]/80 via-[#C6E2F7]/50 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C6E2F7] bg-[#FFFFFF]/95 px-3.5 py-1.5 text-xs font-semibold text-[#4A2B1F] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#A83B57]" />
              <span>Baked Fresh Daily in Adenta, Accra</span>
              <span className="h-1 w-1 rounded-full bg-[#C89B54]" />
              <span className="text-[#966B2B]">GHS Pricing</span>
            </div>

            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.03] tracking-tight text-[#2C1810] sm:text-6xl lg:text-[4.15rem]">
              Sculpted Cakes &amp;{' '}
              <span className="relative inline-block text-[#A83B57]">
                Artisan Catering
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-[#E6C587]/45"
                />
              </span>{' '}
              for Every Accra Celebration.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C3D30] sm:text-lg">
              Explore celebration &amp; graduation cakes, oven-fresh loaf trays,
              chilled parfait cups, flaky Ghanaian meat pies, and bespoke
              multi-tier wedding centerpieces crafted by{' '}
              <strong className="font-semibold text-[#2C1810]">
                {BRAND_INFO.name}
              </strong>
              .
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="gold-shimmer-line relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#2C1810] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-patisserie transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#43251A]"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="h-4 w-4 text-[#E6C587]" />
              </a>

              <a
                href="#custom-studio"
                className="inline-flex items-center gap-2 rounded-full border border-[#A83B57]/40 bg-[#FFFFFF] px-5 py-3.5 text-sm font-semibold text-[#A83B57] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F7E0E6]/65"
              >
                <Sparkles className="h-4 w-4" />
                <span>Custom Cake Studio</span>
              </a>

              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C6E2F7] bg-[#FFFFFF]/90 px-4 py-3.5 text-sm font-semibold text-[#4A2B1F] transition-all hover:border-[#2C1810]/40 hover:bg-[#FFFFFF]"
              >
                <MessageCircle className="h-4 w-4 text-[#A83B57]" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Instant Jump-to-Category Pills */}
            <div className="mt-8">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#966B2B]">
                <Layers className="h-3.5 w-3.5 text-[#A83B57]" />
                Jump Straight Into A Category
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {categoryJumpItems.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() =>
                      onJumpToCategory(category.id as ProductCategory)
                    }
                    className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6E2F7] bg-[#FFFFFF]/95 px-3.5 py-2 text-xs font-semibold text-[#2C1810] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A83B57] hover:bg-[#2C1810] hover:text-[#FFFFFF]"
                  >
                    <span>{category.shortLabel}</span>
                    <ArrowRight className="h-3 w-3 text-[#C89B54] transition-transform group-hover:translate-x-0.5 group-hover:text-[#E6C587]" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Interactive Multi-Plane 3D Showcase Stage */}
          <div
            ref={stageRef}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            className="perspective-stage relative min-w-0 lg:col-span-6"
          >
            <div className="relative mx-auto w-full max-w-lg">
              {/* Interactive Stage Depth Hint + Prev/Next */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/95 px-3 py-1 text-[11px] font-semibold text-[#4A2B1F] ring-1 ring-[#C6E2F7]">
                  <Sparkles className="h-3 w-3 text-[#C89B54]" />
                  {currentEntry.pillarLabel} · {activeIndex + 1}/
                  {featuredEntries.length}
                </span>

                <div className="flex items-center gap-1.5">
                  {heroVideo && (
                    <button
                      type="button"
                      onClick={() =>
                        setHeroMediaMode((mode) =>
                          mode === 'image' ? 'video' : 'image'
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#A83B57] px-3 py-1 text-[11px] font-semibold text-white shadow-xs transition-colors hover:bg-[#C65370]"
                    >
                      {effectiveMediaMode === 'video' ? (
                        <>
                          <ImageIcon className="h-3 w-3" />
                          <span>Show Photo</span>
                        </>
                      ) : (
                        <>
                          <Film className="h-3 w-3" />
                          <span>Play Reel</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => selectIndex(activeIndex - 1)}
                    aria-label="Previous signature creation"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C6E2F7] bg-[#FFFFFF] text-[#2C1810] transition-colors hover:bg-[#2C1810] hover:text-[#FFFFFF]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectIndex(activeIndex + 1)}
                    aria-label="Next signature creation"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C6E2F7] bg-[#FFFFFF] text-[#2C1810] transition-colors hover:bg-[#2C1810] hover:text-[#FFFFFF]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Dedicated Hero Card Stage (Isolated from bottom thumbnail dock) */}
              <div className="relative w-full">
                {/* Centerpiece 3D Perspective Card */}
                <Tilt3DCard
                  maxTilt={11}
                  scale={1.02}
                  perspective={1250}
                  className="rounded-[2.1rem] border border-[#C6E2F7] bg-[#FFFFFF] p-3 shadow-patisserie"
                >
                  <div className="preserve-3d relative overflow-hidden rounded-[1.55rem] bg-[#DCEEFB]">
                    <div className="aspect-[4/4.25] w-full overflow-hidden">
                      {effectiveMediaMode === 'video' && heroVideo ? (
                        <video
                          key={heroVideo.id}
                          src={heroVideo.src}
                          autoPlay
                          loop
                          muted
                          playsInline
                          controls
                          className="h-full w-full bg-black object-cover"
                        />
                      ) : heroImage ? (
                        <img
                          key={heroImage.id}
                          src={heroImage.src}
                          alt={currentHero.name}
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-106"
                        />
                      ) : null}
                    </div>

                    {/* Subtle warm gradient scrim */}
                    {effectiveMediaMode === 'image' && (
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#2C1810]/92 via-[#2C1810]/48 to-transparent" />
                    )}

                    {/* Floating 3D top-left badge */}
                    <div className="translate-z-28 absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/94 px-3 py-1.5 text-xs font-semibold text-[#2C1810] shadow-md backdrop-blur-md">
                      <Award className="h-3.5 w-3.5 text-[#C89B54]" />
                      <span>{currentEntry.accentPitch}</span>
                    </div>

                    {/* Floating 3D bottom info bar */}
                    {effectiveMediaMode === 'image' && currentHero && (
                      <div className="translate-z-40 absolute inset-x-4 bottom-4 flex flex-col gap-3 text-[#FFFFFF] sm:flex-row sm:items-end sm:justify-between">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E6C587]">
                            {currentEntry.pillarLabel}
                          </p>
                          <h2 className="font-display text-2xl font-bold leading-tight sm:text-[1.75rem]">
                            {currentHero.name}
                          </h2>
                          <p className="mt-0.5 text-xs text-[#DCEEFB]/95">
                            {currentHero.unitLabel} ·{' '}
                            <strong className="text-[#E6C587]">
                              {formatGhsCompact(currentHero.priceGhs)}
                            </strong>
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={handleQuickAddHero}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold shadow-lg transition-all ${
                              quickAddedId === currentHero.id
                                ? 'bg-[#2E7D4F] text-white'
                                : 'bg-[#FFFFFF] text-[#2C1810] hover:bg-[#E6C587]'
                            }`}
                          >
                            {quickAddedId === currentHero.id ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" />
                                <span>Quick Add</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => onInspectProduct(currentHero)}
                            className="cursor-pointer rounded-full bg-[#A83B57] px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#C65370]"
                          >
                            Sizes &amp; Info
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </Tilt3DCard>

                {/* Parallax Floating Logo Medallion (Docked cleanly at upper-right inside container bounds) */}
                <div
                  style={{
                    transform: `translate3d(${(-parallax.x * 16).toFixed(
                      1
                    )}px, ${(-parallax.y * 14).toFixed(1)}px, 45px)`,
                    transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="pointer-events-none absolute right-3 top-3 z-20 hidden h-20 w-20 overflow-hidden rounded-full border-4 border-[#FFFFFF] bg-[#FFFFFF] ring-2 ring-[#C89B54]/70 shadow-gold-glow sm:block"
                >
                  <img
                    src={BRAND_INFO.logoSrc}
                    alt="Jovisha Catering Services Medallion"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Parallax Floating Live 360° Kitchen Reel (Docked cleanly along upper-left edge, zero overlap with switcher) */}
                {effectiveMediaMode === 'image' && ambientReel && (
                  <a
                    href="#kitchen-reels"
                    style={{
                      transform: `translate3d(${(parallax.x * 14).toFixed(
                        1
                      )}px, ${(parallax.y * 12).toFixed(1)}px, 40px)`,
                      transition:
                        'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className="group absolute left-3 top-[4.75rem] z-20 hidden w-40 overflow-hidden rounded-2xl border border-[#C89B54]/55 bg-[#2C1810]/95 p-1.5 text-[#FFFFFF] shadow-patisserie backdrop-blur-md transition-colors hover:border-[#E6C587] sm:block xl:-left-6 xl:w-44"
                  >
                    <div className="relative h-20 w-full overflow-hidden rounded-xl bg-black">
                      <video
                        src={ambientReel.src}
                        muted
                        loop
                        autoPlay
                        playsInline
                        className="h-full w-full object-cover opacity-90"
                      />
                      <span className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#A83B57] text-white shadow">
                        <Play className="h-3 w-3 fill-current" />
                      </span>
                    </div>
                    <div className="px-1.5 pb-1 pt-1.5">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E6C587]">
                        360° Kitchen Reel
                      </p>
                      <p className="truncate text-[11px] font-semibold">
                        {ambientReel.title}
                      </p>
                    </div>
                  </a>
                )}
              </div>

              {/* Compact Mobile Reel Link (Shown below hero card on small viewports, zero image overlap) */}
              {ambientReel && (
                <a
                  href="#kitchen-reels"
                  className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[#C89B54]/40 bg-[#2C1810] px-3.5 py-2.5 text-[#FFFFFF] shadow-sm sm:hidden"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A83B57] text-white">
                      <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E6C587]">
                        360° Kitchen Reel
                      </p>
                      <p className="truncate text-xs font-semibold">
                        {ambientReel.title}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#E6C587]" />
                </a>
              )}

              {/* Labeled 5-Item Signature Switcher Dock (Clean spacing, zero clipping at any screen width) */}
              <div className="mt-4 grid w-full grid-cols-3 gap-2 sm:mt-5 sm:grid-cols-5">
                {featuredEntries.map((entry, idx) => {
                  const thumb = entry.product.media.find(
                    (m) => m.type === 'image'
                  );
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={entry.productId}
                      type="button"
                      onClick={() => selectIndex(idx)}
                      className={`group flex min-w-0 w-full cursor-pointer flex-col items-center gap-1.5 overflow-hidden rounded-2xl border p-1.5 text-center transition-all duration-300 ${
                        isActive
                          ? '-translate-y-0.5 border-[#A83B57] bg-[#FFFFFF] shadow-gold-glow ring-1 ring-[#A83B57]/25'
                          : 'border-[#C6E2F7] bg-[#FFFFFF]/88 opacity-90 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#DCEEFB]">
                        {thumb && (
                          <img
                            src={thumb.src}
                            alt={entry.product.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        )}
                      </div>
                      <span
                        className={`block w-full truncate px-0.5 text-[10px] font-semibold leading-tight ${
                          isActive ? 'text-[#A83B57]' : 'text-[#5C3D30]'
                        }`}
                      >
                        {entry.dockLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Service Highlights Ribbon */}
        <div className="mt-14 grid gap-3 rounded-3xl border border-[#C6E2F7] bg-[#FFFFFF]/95 p-4 shadow-xs sm:grid-cols-3 sm:p-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DCEEFB] text-[#A83B57]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#2C1810]">
                Adenta Pickup &amp; Accra Delivery
              </p>
              <p className="text-xs text-[#6B4A3D]">
                Safe delivery across Adenta, Madina, East Legon, Airport &amp; Tema
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DCEEFB] text-[#966B2B]">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#2C1810]">
                Same-Day Loaves, Parfaits &amp; Pies
              </p>
              <p className="text-xs text-[#6B4A3D]">
                48 hrs for celebration cakes · 2–4 weeks for multi-tier weddings
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DCEEFB] text-[#2C1810]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#2C1810]">
                Saved Locally, Ordered Instantly
              </p>
              <p className="text-xs text-[#6B4A3D]">
                Bag, custom requests &amp; drafts persist automatically on your device
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
