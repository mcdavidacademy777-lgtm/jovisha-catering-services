import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Image as ImageIcon,
  Minus,
  Play,
  Plus,
  ShoppingBag,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { getCategoryLabel } from '../data/catalog';
import { useStore } from '../hooks/useStore';
import { formatGhs, formatGhsCompact } from '../utils/format';
import { WeddingPlaceholderArtwork } from './WeddingPlaceholderArtwork';
import type { Product, ProductCategory } from '../types/store';

interface ProductDetailModalProps {
  product: Product | null;
  initialMediaType?: 'image' | 'video';
  onClose: () => void;
  onCustomizeInStudio: (product: Product) => void;
}

const INSCRIPTION_SUGGESTIONS: Record<ProductCategory, string[]> = {
  'celebration-birthday': [
    'Happy Birthday!',
    'Red Velvet Sponge',
    'Less Sugar Frosting',
    'Include Candles',
  ],
  'graduation-event': [
    'Congratulations Class of 2025!',
    'Happy 80th Birthday!',
    'Include School Crest',
    'Gold Leaf Accents',
  ],
  'loaves-parfaits': [
    'Mix Red Velvet & Chocolate',
    'Include Banana Spice Loaf',
    'Chilled Ice Pack Please',
    'Office Gift Ribbon',
  ],
  'pastries-cookies': [
    'Extra Spiced Beef Filling',
    'Half Beef / Half Chicken',
    'Warm Ready For Pickup',
    'Individually Boxed',
  ],
  'wedding-tiered': [
    'Ivory & Champagne Gold Theme',
    'Fruit Cake Bottom Tier',
    'Adenta Venue Setup Needed',
    'Book Tasting Consultation',
  ],
};

export function ProductDetailModal({
  product,
  initialMediaType,
  onClose,
  onCustomizeInStudio,
}: ProductDetailModalProps) {
  const { addToBag, setIsBagOpen } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customNote, setCustomNote] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedVariantId(product.variants[0]?.id ?? '');
    if (initialMediaType) {
      const preferredIdx = product.media.findIndex(
        (m) => m.type === initialMediaType
      );
      setSelectedMediaIndex(preferredIdx >= 0 ? preferredIdx : 0);
    } else {
      setSelectedMediaIndex(0);
    }
    setQuantity(1);
    setCustomNote('');
    setJustAdded(false);
  }, [product, initialMediaType]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && product.media.length > 1) {
        setSelectedMediaIndex((idx) => (idx + 1) % product.media.length);
      } else if (event.key === 'ArrowLeft' && product.media.length > 1) {
        setSelectedMediaIndex(
          (idx) => (idx - 1 + product.media.length) % product.media.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const activeMedia = product.media[selectedMediaIndex];
  const totalGhs = (activeVariant?.priceGhs ?? product.priceGhs) * quantity;
  const suggestionChips = INSCRIPTION_SUGGESTIONS[product.category] ?? [];

  const handleAddToBag = () => {
    if (!activeVariant) return;
    addToBag(product, activeVariant, quantity, customNote);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 2600);
  };

  const handleOpenBagNow = () => {
    onClose();
    setIsBagOpen(true);
  };

  const appendSuggestion = (chip: string) => {
    setCustomNote((prev) => {
      if (!prev.trim()) return chip;
      if (prev.toLowerCase().includes(chip.toLowerCase())) return prev;
      return `${prev.trim()} · ${chip}`;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C1810]/68 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-up relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-[#C89B54]/45 bg-[#FAF5EE] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFFDF9]/92 text-[#2C1810] shadow-md transition-colors hover:bg-[#2C1810] hover:text-[#FAF5EE]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Media Column */}
          <div className="flex flex-col bg-[#F3E2D8]/65 p-5 md:col-span-6">
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-3xl bg-[#2C1810]/10 shadow-patisserie">
              {product.isPlaceholder || !activeMedia ? (
                <WeddingPlaceholderArtwork product={product} />
              ) : activeMedia.type === 'image' ? (
                <img
                  key={activeMedia.id}
                  src={activeMedia.src}
                  alt={activeMedia.caption}
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  key={activeMedia.id}
                  src={activeMedia.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="h-full w-full bg-black object-cover"
                />
              )}

              {/* Media Type Pill */}
              {activeMedia && (
                <span className="pointer-events-none absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#2C1810]/85 px-3 py-1 text-[11px] font-semibold text-[#FAF5EE] backdrop-blur-md">
                  {activeMedia.type === 'video' ? (
                    <>
                      <Film className="h-3.5 w-3.5 text-[#E6C587]" />
                      <span>.mp4 Showcase Clip</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="h-3.5 w-3.5 text-[#E6C587]" />
                      <span>Bakery Photo</span>
                    </>
                  )}
                </span>
              )}

              {/* Prev / Next Arrows for Multi-Media Products */}
              {product.media.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedMediaIndex(
                        (idx) =>
                          (idx - 1 + product.media.length) %
                          product.media.length
                      )
                    }
                    aria-label="Previous media"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#2C1810] shadow-md transition-colors hover:bg-[#2C1810] hover:text-[#FAF5EE]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedMediaIndex(
                        (idx) => (idx + 1) % product.media.length
                      )
                    }
                    aria-label="Next media"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#2C1810] shadow-md transition-colors hover:bg-[#2C1810] hover:text-[#FAF5EE]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {/* Active Caption */}
            {activeMedia && (
              <p className="mt-3 text-xs font-medium text-[#5C3D30]">
                {activeMedia.caption}
              </p>
            )}

            {/* Effortless Photo ↔ Video Switcher & Thumbnail Strip */}
            {product.media.length > 1 && (
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {product.media.map((mediaItem, idx) => {
                  const selected = idx === selectedMediaIndex;
                  return (
                    <button
                      key={mediaItem.id}
                      type="button"
                      onClick={() => setSelectedMediaIndex(idx)}
                      className={`group flex cursor-pointer items-center gap-2 rounded-2xl border p-1.5 pr-3 text-xs font-semibold transition-all ${
                        selected
                          ? 'border-[#A83B57] bg-[#2C1810] text-[#FAF5EE] shadow-md'
                          : 'border-[#C89B54]/35 bg-[#FFFDF9] text-[#4A2B1F] hover:border-[#A83B57]'
                      }`}
                    >
                      <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-[#180C08]">
                        {mediaItem.type === 'image' ? (
                          <img
                            src={mediaItem.src}
                            alt={mediaItem.caption}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <>
                            <video
                              src={mediaItem.src}
                              muted
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover opacity-80"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/25 text-white">
                              <Play className="h-3.5 w-3.5 fill-current" />
                            </span>
                          </>
                        )}
                      </div>
                      <span>
                        {mediaItem.type === 'video'
                          ? 'Showcase Clip'
                          : 'Studio Photo'}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Configuration Column */}
          <div className="flex flex-col p-6 sm:p-8 md:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#966B2B]">
              <Sparkles className="h-3.5 w-3.5 text-[#A83B57]" />
              <span>{getCategoryLabel(product.category)}</span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-1.5 font-display text-3xl font-bold leading-tight text-[#2C1810] sm:text-4xl"
            >
              {product.name}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[#5C3D30]">
              {product.description}
            </p>

            {/* Lead Time & Flavors */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-[#6B4A3D]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFDF9] px-3 py-1 font-medium ring-1 ring-[#C89B54]/30">
                <Clock className="h-3.5 w-3.5 text-[#A83B57]" />
                {product.leadTime}
              </span>
              {product.flavors.map((flavor) => (
                <span
                  key={flavor}
                  className="rounded-full bg-[#F7E0E6]/65 px-3 py-1 font-medium text-[#7D2840]"
                >
                  {flavor}
                </span>
              ))}
            </div>

            {/* Size / Pack / Tier Selector in GH₵ */}
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]">
                  Select Variant / Pack / Tier (GH₵)
                </p>
                <span className="text-[11px] font-medium text-[#966B2B]">
                  {product.variants.length} option
                  {product.variants.length === 1 ? '' : 's'}
                </span>
              </div>
              <div className="mt-2 space-y-2">
                {product.variants.map((variant) => {
                  const isSelected = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                        isSelected
                          ? 'border-[#A83B57] bg-[#FFFDF9] shadow-sm ring-1 ring-[#A83B57]/30'
                          : 'border-[#C89B54]/30 bg-[#FFFDF9]/70 hover:border-[#C89B54]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            isSelected
                              ? 'border-[#A83B57] bg-[#A83B57] text-white'
                              : 'border-[#C89B54]/50'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#2C1810]">
                            {variant.label}
                          </p>
                          <p className="text-xs text-[#725042]">
                            Serves {variant.serves}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-[#2C1810]">
                        {formatGhs(variant.priceGhs)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Inscription / Note Input + Quick Chips */}
            <div className="mt-5">
              <label
                htmlFor="modal-custom-note"
                className="block text-xs font-semibold uppercase tracking-wider text-[#4A2B1F]"
              >
                Custom Inscription, Flavor or Delivery Note
              </label>
              <input
                id="modal-custom-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder='e.g. "Happy Birthday Ama!", Red Velvet sponge, less sugar'
                className="mt-1.5 w-full rounded-2xl border border-[#C89B54]/35 bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#2C1810] placeholder:text-[#96796C] focus:border-[#A83B57] focus:outline-none"
              />
              {suggestionChips.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {suggestionChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => appendSuggestion(chip)}
                      className="cursor-pointer rounded-full border border-[#C89B54]/30 bg-[#FFFDF9] px-2.5 py-1 text-[11px] font-medium text-[#5C3D30] transition-colors hover:border-[#A83B57] hover:text-[#A83B57]"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quantity & Instant Add-to-Bag Feedback */}
            <div className="mt-5 flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center rounded-full border border-[#C89B54]/40 bg-[#FFFDF9] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#2C1810] hover:bg-[#FAF5EE]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-8 text-center text-sm font-bold text-[#2C1810]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#2C1810] hover:bg-[#FAF5EE]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-patisserie transition-all ${
                  justAdded
                    ? 'bg-[#2E7D4F] text-white'
                    : 'bg-[#2C1810] text-[#FAF5EE] hover:bg-[#43251A]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Bag · {formatGhsCompact(totalGhs)}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4 text-[#E6C587]" />
                    <span>Add to Bag · {formatGhs(totalGhs)}</span>
                  </>
                )}
              </button>
            </div>

            {/* Instant Post-Add Action Bar */}
            {justAdded && (
              <div className="animate-fade-up mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[#2E7D4F]/30 bg-[#EBF7F0] px-4 py-2.5 text-xs text-[#1E5636]">
                <span className="font-semibold">
                  Saved to your bakery bag!
                </span>
                <button
                  type="button"
                  onClick={handleOpenBagNow}
                  className="cursor-pointer rounded-full bg-[#2E7D4F] px-3.5 py-1 text-[11px] font-semibold text-white hover:bg-[#24633E]"
                >
                  Open Bag &amp; Checkout →
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onCustomizeInStudio(product);
                onClose();
              }}
              className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#A83B57]/35 bg-[#F7E0E6]/45 px-4 py-2.5 text-xs font-semibold text-[#A83B57] transition-colors hover:bg-[#A83B57] hover:text-white"
            >
              <Wand2 className="h-3.5 w-3.5" />
              <span>Customize Colors, Tiers or Event Catering in Studio</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
