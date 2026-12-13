import {
  ArrowUpRight,
  Check,
  Film,
  Image as ImageIcon,
  Pause,
  Play,
  Plus,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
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
  const [viewMode, setViewMode] = useState<'video' | 'photo'>('video');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [selectedVariantId, setSelectedVariantId] = useState(
    linkedProduct?.variants[0]?.id ?? ''
  );
  const [quickNote, setQuickNote] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant =
    linkedProduct?.variants.find((v) => v.id === selectedVariantId) ??
    linkedProduct?.variants[0];

  // Pause automatically if another reel becomes active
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

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleQuickAddFromReel = () => {
    if (!linkedProduct || !selectedVariant) return;
    addToBag(linkedProduct, selectedVariant, 1, quickNote);
    setJustAdded(true);
    setQuickNote('');
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const showPhoto = viewMode === 'photo' && Boolean(reel.posterPhotoSrc);

  return (
    <Tilt3DCard
      maxTilt={6}
      scale={1.015}
      className="h-full rounded-[1.75rem] border border-[#E6C587]/25 bg-[#3A2117] p-3 shadow-2xl"
    >
      <div className="flex h-full flex-col">
        <div className="relative aspect-[9/11.5] w-full overflow-hidden rounded-[1.25rem] bg-[#180C08]">
          {showPhoto && reel.posterPhotoSrc ? (
            <img
              src={reel.posterPhotoSrc}
              alt={reel.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              src={reel.src}
              muted={isMuted}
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
          )}

          {/* Top Tag & Photo/Video Switcher */}
          <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <div className="pointer-events-none flex items-center gap-1.5 rounded-full bg-[#2C1810]/85 px-2.5 py-1 text-[10px] font-semibold text-[#E6C587] backdrop-blur-md">
              <Film className="h-3 w-3" />
              <span>{reel.highlightTag}</span>
            </div>

            {reel.posterPhotoSrc && (
              <button
                type="button"
                onClick={() =>
                  setViewMode((mode) => (mode === 'video' ? 'photo' : 'video'))
                }
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#FAF5EE]/92 px-2.5 py-1 text-[10px] font-semibold text-[#2C1810] shadow transition-colors hover:bg-[#E6C587]"
                title="Switch between .mp4 clip and photo"
              >
                {showPhoto ? (
                  <>
                    <Film className="h-3 w-3 text-[#A83B57]" />
                    <span>Clip</span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="h-3 w-3 text-[#A83B57]" />
                    <span>Photo</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Playback Controls when in video mode */}
          {!showPhoto && (
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#2C1810]/85 text-[#FAF5EE] backdrop-blur-md transition-colors hover:bg-[#A83B57]"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#A83B57] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#C65370]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Info & Quick-Order Footer */}
        <div className="flex flex-1 flex-col px-1 pb-1 pt-3.5 text-[#FAF5EE]">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-2xl font-bold leading-tight">
              {reel.title}
            </h3>
            <span className="shrink-0 rounded-full bg-[#E6C587]/18 px-2.5 py-1 text-xs font-bold text-[#E6C587]">
              {formatGhsCompact(
                selectedVariant?.priceGhs ?? reel.priceHighlightGhs ?? 0
              )}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#EED0C2]/80">
            {reel.subtitle}
          </p>

          {/* Inline Variant Picker & Quick Note right on the Reel */}
          {linkedProduct && selectedVariant && (
            <div className="mt-3 space-y-2 border-t border-[#E6C587]/16 pt-3">
              <select
                value={selectedVariant.id}
                onChange={(e) => setSelectedVariantId(e.target.value)}
                aria-label={`Select pack or size for ${reel.title}`}
                className="w-full cursor-pointer rounded-xl border border-[#E6C587]/28 bg-[#2C1810] px-2.5 py-2 text-[11px] font-medium text-[#FAF5EE] focus:border-[#E6C587] focus:outline-none"
              >
                {linkedProduct.variants.map((variant) => (
                  <option key={variant.id} value={variant.id}>
                    {variant.label} — {formatGhsCompact(variant.priceGhs)}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={quickNote}
                onChange={(e) => setQuickNote(e.target.value)}
                placeholder="Optional inscription / flavor note..."
                className="w-full rounded-xl border border-[#E6C587]/22 bg-[#2C1810]/70 px-2.5 py-1.5 text-[11px] text-[#FAF5EE] placeholder:text-[#EED0C2]/45 focus:border-[#E6C587] focus:outline-none"
              />
            </div>
          )}

          <div className="mt-auto flex items-center gap-2 pt-3">
            {linkedProduct && selectedVariant && (
              <button
                type="button"
                onClick={handleQuickAddFromReel}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-full px-3 py-2 text-[11px] font-semibold transition-all ${
                  justAdded
                    ? 'bg-[#2E7D4F] text-white'
                    : 'bg-[#A83B57] text-white hover:bg-[#C65370]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Added!</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add · {formatGhsCompact(selectedVariant.priceGhs)}</span>
                  </>
                )}
              </button>
            )}

            {linkedProduct && (
              <button
                type="button"
                onClick={() => onInspectProduct(linkedProduct, 'video')}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#E6C587]/35 px-3 py-2 text-[11px] font-semibold text-[#E6C587] transition-colors hover:bg-[#E6C587] hover:text-[#2C1810]"
                title="Open full modal with video & customization"
              >
                <span>Inspect</span>
                <ArrowUpRight className="h-3 w-3" />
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
    <section
      id="kitchen-reels"
      className="relative overflow-hidden bg-[#2C1810] py-20 text-[#FAF5EE]"
    >
      {/* Ambient champagne gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#C89B54]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-[#A83B57]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C587]">
              <Sparkles className="h-3.5 w-3.5" />
              Behind The Oven · Interactive Video Reels
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
              Watch, Customize &amp; Add Directly From Our Reels
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#EED0C2]/80 sm:text-base">
              Toggle between photos and .mp4 showcase clips, pick your preferred
              cake size or pastry tray in GH₵, add a quick note, and drop
              straight into your bag.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#E6C587]/30 bg-[#3A2117] px-4 py-2 text-xs font-semibold text-[#E6C587] md:self-auto">
            <Film className="h-4 w-4" />
            <span>{VIDEO_REELS.length} Interactive .mp4 Showcases</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
