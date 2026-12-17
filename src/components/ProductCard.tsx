import { Check } from 'lucide-react';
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
}

export function ProductCard({ product, onInspect }: ProductCardProps) {
  const { addToBag } = useStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [justAdded, setJustAdded] = useState(false);

  const imageMedia = product.media.find((item) => item.type === 'image');
  const videoMedia = product.media.find((item) => item.type === 'video');
  const activeMedia = imageMedia ?? videoMedia ?? product.media[0];
  const defaultVariant = product.variants[0];

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Ignore browser autoplay restrictions
      });
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleBuyNow = () => {
    if (!defaultVariant) {
      onInspect(product);
      return;
    }
    addToBag(product, defaultVariant, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <Tilt3DCard
      maxTilt={6}
      scale={1.015}
      className="group h-full rounded-2xl border border-[#C6E2F7] bg-[#FFFFFF] shadow-patisserie transition-shadow duration-300 hover:shadow-patisserie-hover"
    >
      <article
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex h-full flex-col overflow-hidden rounded-2xl"
      >
        {/* Clean Uncluttered Image / Video Frame */}
        <button
          type="button"
          onClick={() => onInspect(product)}
          aria-label={`View details for ${product.name}`}
          className="relative block aspect-[4/4.2] w-full cursor-pointer overflow-hidden bg-[#DCEEFB] text-left focus:outline-none"
        >
          {!activeMedia ? (
            <WeddingPlaceholderArtwork product={product} compact />
          ) : activeMedia.type === 'image' ? (
            <img
              src={activeMedia.src}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <video
              ref={videoRef}
              key={activeMedia.id}
              src={activeMedia.src}
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full bg-[#1C0F0A] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </button>

        {/* Minimal Card Body: Title, Category Line, GH₵ Price, Single BUY NOW Action */}
        <div className="flex flex-1 flex-col p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#966B2B]">
            {getCategoryLabel(product.category)}
          </p>

          <h3 className="mt-1 font-display text-xl font-bold leading-snug text-[#2C1810]">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="line-clamp-2 cursor-pointer text-left transition-colors hover:text-[#A83B57]"
            >
              {product.name}
            </button>
          </h3>

          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
            <p className="text-base font-bold text-[#2C1810]">
              {formatGhsCompact(product.priceGhs)}
            </p>

            <button
              type="button"
              onClick={handleBuyNow}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition-all duration-200 hover:-translate-y-0.5 ${
                justAdded
                  ? 'bg-[#2E7D4F] text-white'
                  : 'bg-[#2C1810] text-white hover:bg-[#A83B57]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <span>BUY NOW</span>
              )}
            </button>
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
