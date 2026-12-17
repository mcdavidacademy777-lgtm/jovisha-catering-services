import {
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Image as ImageIcon,
  MapPin,
  Plus,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import {
  BRAND_INFO,
  CATALOG_CATEGORIES,
  HERO_BACKGROUND_VIDEO_SRC,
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

const HERO_BG_VIDEO_SRC = HERO_BACKGROUND_VIDEO_SRC;
const HERO_BG_POSTER_SRC = '/assets/cakes/happy-birthday-gold-topper-cake.jpeg';

const HERO_FEATURE_SLOTS: HeroFeatureSlot[] = [
  {
    productId: 'cake-golden-milestone-citrus',
    pillarLabel: 'Celebration Cake',
    dockLabel: 'Celebration',
    accentPitch: 'Gold Pearls & Citrus',
  },
  {
    productId: 'wedding-3-tier-royal-adenta',
    pillarLabel: 'Wedding Cake',
    dockLabel: 'Wedding',
    accentPitch: '3-Tier Royal Kente Gold',
  },
  {
    productId: 'cake-assorted-gourmet-loaves',
    pillarLabel: 'Loaf Cakes',
    dockLabel: 'Loaf Cakes',
    accentPitch: '4 Oven-Fresh Flavors',
  },
  {
    productId: 'dessert-chocolate-vanilla-parfait',
    pillarLabel: 'Parfait Cup',
    dockLabel: 'Parfaits',
    accentPitch: 'Chilled Dome Cup',
  },
  {
    productId: 'pastry-ghanaian-meat-pies',
    pillarLabel: 'Savory Pastry',
    dockLabel: 'Meat Pies',
    accentPitch: 'Golden Flaky Trays',
  },
];

export function HeroStage3D({
  onInspectProduct,
  onJumpToCategory,
}: HeroStage3DProps) {
  const { products, addToBag } = useStore();
  const stageRef = useRef<HTMLDivElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mq.matches);
    syncPreference();
    mq.addEventListener('change', syncPreference);
    return () => mq.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    const videoEl = bgVideoRef.current;
    if (!videoEl) return;
    if (prefersReducedMotion) {
      videoEl.pause();
    } else {
      videoEl.play().catch(() => {
        // Ignore browser autoplay restrictions cleanly
      });
    }
  }, [prefersReducedMotion]);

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
    accentPitch: 'Baked Fresh Daily',
    product: products[0],
  };

  const currentHero = currentEntry.product;
  const heroImage = currentHero?.media.find((m) => m.type === 'image');
  const heroVideo = currentHero?.media.find((m) => m.type === 'video');
  const effectiveMediaMode =
    heroMediaMode === 'video' && heroVideo ? 'video' : 'image';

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
      className="relative overflow-hidden border-b border-[#C6E2F7] pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14"
    >
      {/* Full-Bleed Ambient Hero Background Video + Light #DCEEFB Scrim + Warm Champagne-Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {prefersReducedMotion ? (
          <img
            src={HERO_BG_POSTER_SRC}
            alt=""
            className="h-full w-full scale-102 object-cover opacity-45"
          />
        ) : (
          <video
            ref={bgVideoRef}
            src={HERO_BG_VIDEO_SRC}
            poster={HERO_BG_POSTER_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full scale-102 object-cover opacity-75 contrast-[1.03] saturate-[1.05] sm:opacity-80 lg:opacity-85"
          />
        )}

        {/* Light directional #DCEEFB veil so celebration candles, sparklers & guests stay clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#DCEEFB]/62 via-[#DCEEFB]/34 to-[#DCEEFB]/22" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#DCEEFB] via-[#DCEEFB]/55 to-transparent" />

        {/* Subtle warm champagne-gold (#C89B54) radial sheen */}
        <div
          className="absolute -left-24 top-0 h-[380px] w-[460px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(200, 155, 84, 0.20) 0%, rgba(230, 197, 135, 0.08) 44%, transparent 72%)',
          }}
        />
        <div
          className="absolute -right-20 top-8 h-[460px] w-[540px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(200, 155, 84, 0.22) 0%, rgba(230, 197, 135, 0.10) 42%, transparent 74%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Concise Editorial Banner Copy with Soft Frosted Readability Backing */}
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] border border-white/65 bg-[#DCEEFB]/62 p-6 shadow-[0_12px_36px_-14px_rgba(44,24,16,0.18)] backdrop-blur-md sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6E2F7] bg-[#FFFFFF]/95 px-3.5 py-1 text-xs font-semibold text-[#4A2B1F] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#C89B54]" />
                <span>Adenta, Accra · Baked Fresh Daily</span>
              </div>

              <h1 className="mt-5 font-display text-5xl font-bold leading-[1.03] tracking-tight text-[#2C1810] sm:text-6xl lg:text-[4.1rem]">
                Sculpted Cakes &amp;{' '}
                <span className="text-[#A83B57]">Artisan Catering.</span>
              </h1>

              <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-[#2C1810]/90 sm:text-lg">
                Celebration &amp; wedding cakes, chilled parfait cups, and golden
                Ghanaian pastries — ordered effortlessly in GH₵.
              </p>

              {/* Bold Primary SHOP NOW CTA + Secondary Custom Button */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#catalog"
                  className="gold-shimmer-line relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#A83B57] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-patisserie transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65370]"
                >
                  <span>SHOP NOW</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#custom-studio"
                  className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-[#FFFFFF]/95 px-5 py-3.5 text-sm font-semibold text-[#2C1810] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C89B54] hover:text-[#A83B57]"
                >
                  <span>Custom Cake Studio</span>
                </a>
              </div>

              {/* Scannable Category Shortcuts */}
              <div className="mt-6 flex flex-wrap gap-2">
                {categoryJumpItems.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() =>
                      onJumpToCategory(category.id as ProductCategory)
                    }
                    className="cursor-pointer rounded-full border border-white/75 bg-[#FFFFFF]/92 px-3.5 py-1.5 text-xs font-semibold text-[#2C1810] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C89B54] hover:bg-[#2C1810] hover:text-white"
                  >
                    {category.shortLabel}
                  </button>
                ))}
              </div>

              {/* Tight 3-Point Trust Bar */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#2C1810]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#A83B57]" />
                  Free Adenta Pickup
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#966B2B]" />
                  Accra Delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#2C1810]" />
                  Same-Day Treats
                </span>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Showcase Stage */}
          <div
            ref={stageRef}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            className="perspective-stage relative min-w-0 lg:col-span-6"
          >
            <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
              {/* Top Stage Controls */}
              <div className="mb-2.5 flex items-center justify-between gap-2">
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
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#A83B57] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#C65370]"
                    >
                      {effectiveMediaMode === 'video' ? (
                        <>
                          <ImageIcon className="h-3 w-3" />
                          <span>Photo</span>
                        </>
                      ) : (
                        <>
                          <Film className="h-3 w-3" />
                          <span>Clip</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => selectIndex(activeIndex - 1)}
                    aria-label="Previous featured item"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C6E2F7] bg-[#FFFFFF] text-[#2C1810] transition-colors hover:bg-[#2C1810] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectIndex(activeIndex + 1)}
                    aria-label="Next featured item"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C6E2F7] bg-[#FFFFFF] text-[#2C1810] transition-colors hover:bg-[#2C1810] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Isolated 3D Card Frame */}
              <div className="relative w-full">
                <Tilt3DCard
                  maxTilt={10}
                  scale={1.018}
                  perspective={1250}
                  className="rounded-[2rem] border border-[#C6E2F7] bg-[#FFFFFF] p-2.5 shadow-patisserie"
                >
                  <div className="preserve-3d relative overflow-hidden rounded-[1.45rem] bg-[#DCEEFB]">
                    <div className="aspect-[4/4.05] w-full overflow-hidden">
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
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      ) : null}
                    </div>

                    {effectiveMediaMode === 'image' && (
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#2C1810]/90 via-[#2C1810]/45 to-transparent" />
                    )}

                    <div className="translate-z-28 absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/94 px-3 py-1 text-xs font-semibold text-[#2C1810] shadow-md backdrop-blur-md">
                      <Award className="h-3.5 w-3.5 text-[#C89B54]" />
                      <span>{currentEntry.accentPitch}</span>
                    </div>

                    {effectiveMediaMode === 'image' && currentHero && (
                      <div className="translate-z-40 absolute inset-x-4 bottom-4 flex flex-col gap-2.5 text-white sm:flex-row sm:items-end sm:justify-between">
                        <div className="min-w-0">
                          <h2 className="font-display text-2xl font-bold leading-tight">
                            {currentHero.name}
                          </h2>
                          <p className="mt-0.5 text-xs text-[#DCEEFB]">
                            Starting at{' '}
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
                                <span>Add</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => onInspectProduct(currentHero)}
                            className="cursor-pointer rounded-full bg-[#A83B57] px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#C65370]"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </Tilt3DCard>

                {/* Subtle Floating Crest Medallion */}
                <div
                  style={{
                    transform: `translate3d(${(-parallax.x * 14).toFixed(
                      1
                    )}px, ${(-parallax.y * 12).toFixed(1)}px, 40px)`,
                    transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="pointer-events-none absolute right-3 top-3 z-20 hidden h-16 w-16 overflow-hidden rounded-full border-4 border-[#FFFFFF] bg-[#FFFFFF] ring-2 ring-[#C89B54]/75 shadow-gold-glow sm:block"
                >
                  <img
                    src={BRAND_INFO.logoSrc}
                    alt="Jovisha Catering Services crest"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* 5-Item Thumbnail Switcher */}
              <div className="mt-3.5 grid w-full grid-cols-3 gap-2 sm:grid-cols-5">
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
                      className={`group flex min-w-0 w-full cursor-pointer flex-col items-center gap-1 overflow-hidden rounded-2xl border p-1.5 text-center transition-all duration-300 ${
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
      </div>
    </section>
  );
}
