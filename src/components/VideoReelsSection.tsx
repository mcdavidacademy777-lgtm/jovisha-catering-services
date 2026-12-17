import { Check, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { VIDEO_REELS } from '../data/catalog';
import { useStore } from '../hooks/useStore';
import { formatGhsCompact } from '../utils/format';
import { Tilt3DCard } from './Tilt3DCard';
import type { Product, VideoReel } from '../types/store';

interface VideoReelsSectionProps {
  onInspectProduct: (product: Product, preferredMedia?: 'image' | 'video') => void;
}

function ReelCard({
  reel,
  linkedProduct,
  isActiveReel,
  onActivateReel,
  onInspectProduct,
}: {
  reel: VideoReel;
  linkedProduct?: Product;
  isActiveReel: boolean;
  onActivateReel: (reelId: string | null) => void;
  onInspectProduct: (product: Product, preferredMedia?: 'image' | 'video') => void;
}) {
  const { addToBag } = useStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (!isActiveReel && !el.paused) {
      el.pause();
      setIsPlaying(false);
    }
  }, [isActiveReel]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      onActivateReel(reel.id);
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
      onActivateReel(null);
    }
  };

  const handleBuy = () => {
    if (!linkedProduct || !linkedProduct.variants[0]) return;
    addToBag(linkedProduct, linkedProduct.variants[0], 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <Tilt3DCard
      maxTilt={5}
      scale={1.012}
      className="h-full rounded-2xl border border-[#C6E2F7] bg-[#FFFFFF] p-2.5 shadow-patisserie"
    >
      <div className="flex h-full flex-col">
        <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-xl bg-[#1C0F0A]">
          <video
            ref={videoRef}
            src={reel.src}
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => {
              setIsPlaying(true);
              onActivateReel(reel.id);
            }}
            onPause={() => setIsPlaying(false)}
            onClick={togglePlay}
            className="h-full w-full cursor-pointer object-cover"
          />

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}
            className="absolute bottom-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#A83B57] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#C65370]"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 translate-x-0.5 fill-current" />
            )}
          </button>
        </div>

        <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
          <h3 className="font-display text-lg font-bold leading-snug text-[#2C1810]">
            {linkedProduct ? (
              <button
                type="button"
                onClick={() => onInspectProduct(linkedProduct, 'video')}
                className="cursor-pointer text-left hover:text-[#A83B57]"
              >
                {reel.title}
              </button>
            ) : (
              reel.title
            )}
          </h3>

          <div className="mt-auto flex items-center justify-between gap-2 pt-3">
            {reel.priceHighlightGhs && (
              <span className="text-sm font-bold text-[#2C1810]">
                {formatGhsCompact(reel.priceHighlightGhs)}
              </span>
            )}
            {linkedProduct && (
              <button
                type="button"
                onClick={handleBuy}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                  justAdded
                    ? 'bg-[#2E7D4F] text-white'
                    : 'bg-[#2C1810] text-white hover:bg-[#A83B57]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>Added</span>
                  </>
                ) : (
                  <span>BUY NOW</span>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </Tilt3DCard>
  );
}

export function VideoReelsSection({
  onInspectProduct,
}: VideoReelsSectionProps) {
  const { products } = useStore();
  const [activeReelId, setActiveReelId] = useState<string | null>(null);

  if (VIDEO_REELS.length === 0) return null;

  return (
    <section id="kitchen-reels" className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#966B2B]">
              Kitchen Reels
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#2C1810] sm:text-4xl">
              Fresh Out of Our Oven
            </h2>
          </div>
          <p className="text-xs text-[#624336]">
            Tap any clip to play · Click title for full sizes &amp; notes
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEO_REELS.map((reel) => {
            const linkedProduct = products.find(
              (p) => p.id === reel.linkedProductId
            );
            return (
              <ReelCard
                key={reel.id}
                reel={reel}
                linkedProduct={linkedProduct}
                isActiveReel={activeReelId === reel.id}
                onActivateReel={setActiveReelId}
                onInspectProduct={onInspectProduct}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
