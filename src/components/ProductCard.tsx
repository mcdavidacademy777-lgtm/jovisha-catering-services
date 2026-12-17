import {
  Check,
  Clock,
  Film,
  Heart,
  Image as ImageIcon,
  Plus,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { getCategoryLabel } from '../data/catalog';
import { useStore } from '../hooks/useStore';
import { formatGhsCompact } from '../utils/format';
import { Tilt3DCard } from './Tilt3DCard';
import { WeddingPlaceholderArtwork } from './WeddingPlaceholderArtwork';
import type { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  onInspect: (product: Product) => void;
  onCustomizeWedding?: (product: Product) => void;
}

export function ProductCard({
  product,
  onInspect,
  onCustomizeWedding,
}: ProductCardProps) {
  const { favorites, toggleFavorite, addToBag } = useStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showCardVideo, setShowCardVideo] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const isFavorite = favorites.includes(product.id);
  const imageMedia = product.media.find((item) => item.type === 'image');
  const videoMedia = product.media.find((item) => item.type === 'video');
  const hasBothMedia = Boolean(imageMedia && videoMedia);
  const defaultVariant = product.variants[0];

  const activeMedia =
    showCardVideo && videoMedia
      ? videoMedia
      : imageMedia ?? videoMedia ?? product.media[0];

  const minPrice = Math.min(...product.variants.map((v) => v.priceGhs));
  const maxPrice = Math.max(...product.variants.map((v) => v.priceGhs));

  const handleCardMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Ignore browser autoplay restrictions
      });
    }
  };

  const handleCardMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleQuickAdd = () => {
    if (!defaultVariant) return;
    addToBag(product, defaultVariant, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <Tilt3DCard
      maxTilt={8}
      scale={1.02}
      className="group h-full rounded-[1.75rem] border border-[#C6E2F7] bg-[#FFFFFF] shadow-patisserie transition-shadow duration-300 hover:shadow-patisserie-hover"
    >
      <article
        onMouseEnter={handleCardMouseEnter}
        onMouseLeave={handleCardMouseLeave}
        className="preserve-3d flex h-full flex-col overflow-hidden rounded-[1.75rem]"
      >
        {/* Uniform Visual Frame (Zero layout shift between photos, videos & fallback artwork) */}
        <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#DCEEFB]">
          {!activeMedia ? (
            <WeddingPlaceholderArtwork product={product} />
          ) : activeMedia.type === 'image' ? (
            <img
              src={activeMedia.src}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-107"
            />
          ) : (
            <div className="relative h-full w-full bg-[#1C0F0A]">
              <video
                ref={videoRef}
                key={activeMedia.id}
                src={activeMedia.src}
                muted
                loop
                autoPlay={showCardVideo}
                playsInline
                preload="metadata"
                className="h-full w-full object-cover opacity-95 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2C1810]/55 via-transparent to-transparent" />
            </div>
          )}

          {/* Top Floating 3D Badges */}
          <div className="translate-z-28 pointer-events-none absolute inset-x-3.5 top-3.5 z-10 flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {product.badge && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#2C1810]/86 px-3 py-1 text-[11px] font-semibold text-[#FFFFFF] shadow-md backdrop-blur-md">
                  <Sparkles className="h-3 w-3 text-[#E6C587]" />
                  {product.badge}
                </span>
              )}
              {hasBothMedia ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowCardVideo((prev) => !prev);
                  }}
                  className="pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#A83B57]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-md transition-transform hover:scale-105 hover:bg-[#C65370]"
                  title="Switch between photo and .mp4 showcase clip"
                >
                  {showCardVideo ? (
                    <>
                      <ImageIcon className="h-3 w-3" />
                      <span>Photo</span>
                    </>
                  ) : (
                    <>
                      <Film className="h-3 w-3" />
                      <span>Play Clip</span>
                    </>
                  )}
                </button>
              ) : videoMedia ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#A83B57]/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-md">
                  <Film className="h-3 w-3" />
                  <span>Video</span>
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(product.id);
              }}
              aria-label={
                isFavorite
                  ? `Remove ${product.name} from favorites`
                  : `Save ${product.name} to favorites`
              }
              className={`pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full shadow-md backdrop-blur-md transition-all duration-200 hover:scale-110 ${
                isFavorite
                  ? 'bg-[#A83B57] text-white'
                  : 'bg-[#FFFFFF]/92 text-[#4A2B1F] hover:text-[#A83B57]'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
              />
            </button>
          </div>

          {/* Clickable overlay for inspection */}
          <button
            type="button"
            onClick={() => onInspect(product)}
            className="absolute inset-0 cursor-pointer bg-transparent focus:outline-none"
            aria-label={`Inspect ${product.name}`}
          />
        </div>

        {/* Content Body */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#966B2B]">
                {getCategoryLabel(product.category)}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold leading-snug text-[#2C1810]">
                <button
                  type="button"
                  onClick={() => onInspect(product)}
                  className="cursor-pointer text-left transition-colors hover:text-[#A83B57]"
                >
                  {product.name}
                </button>
              </h3>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-lg font-bold text-[#2C1810]">
                {formatGhsCompact(minPrice)}
              </p>
              <p className="text-[10px] font-medium text-[#725042]">
                {maxPrice > minPrice
                  ? `up to ${formatGhsCompact(maxPrice)}`
                  : product.variants.length > 1
                    ? `${product.variants.length} packs`
                    : 'Standard'}
              </p>
            </div>
          </div>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#624336]">
            {product.subtitle}
          </p>

          {/* Flavor pills */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {product.flavors.slice(0, 3).map((flavor) => (
              <span
                key={flavor}
                className="rounded-full bg-[#DCEEFB]/70 px-2.5 py-0.5 text-[11px] font-medium text-[#4A2B1F] ring-1 ring-[#C6E2F7]"
              >
                {flavor}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <div className="mb-3 flex items-center justify-between text-xs text-[#725042]">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#C89B54]" />
                {product.leadTime}
              </span>
              <button
                type="button"
                onClick={() => onInspect(product)}
                className="cursor-pointer font-semibold text-[#A83B57] underline-offset-4 hover:underline"
              >
                Sizes &amp; Notes
              </button>
            </div>

            <div className="flex items-center gap-2">
              {defaultVariant && (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${
                    justAdded
                      ? 'bg-[#2E7D4F] text-white'
                      : 'bg-[#2C1810] text-[#FFFFFF] hover:bg-[#43251A]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5 text-[#E6C587]" />
                      <span>
                        {product.category === 'wedding-tiered'
                          ? 'Reserve Tier'
                          : 'Add to Bag'}
                      </span>
                    </>
                  )}
                </button>
              )}

              {product.category === 'wedding-tiered' && onCustomizeWedding && (
                <button
                  type="button"
                  onClick={() => onCustomizeWedding(product)}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#A83B57]/40 bg-[#F7E0E6]/60 px-3.5 py-2.5 text-xs font-semibold text-[#A83B57] transition-all hover:bg-[#A83B57] hover:text-white"
                  title="Customize this tiered wedding cake in our Custom Studio"
                >
                  <Wand2 className="h-3.5 w-3.5" />
                  <span>Customize</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
