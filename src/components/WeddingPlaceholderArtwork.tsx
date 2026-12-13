import { Camera, Sparkles } from 'lucide-react';
import type { Product } from '../types/store';

interface WeddingPlaceholderArtworkProps {
  product: Product;
  compact?: boolean;
}

export function WeddingPlaceholderArtwork({
  product,
  compact = false,
}: WeddingPlaceholderArtworkProps) {
  const meta = product.placeholderMeta;
  const tiers = meta?.tierCount ?? 3;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-[#FBF4EB] via-[#F4E3D7] to-[#EAD0C2] p-5 text-center">
      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-2xl border border-dashed border-[#C89B54]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C89B54]/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#A83B57]/12 blur-2xl"
      />

      {/* Top slot tag */}
      <div className="relative z-10 flex w-full items-center justify-between text-[11px] font-medium tracking-wide text-[#5B392B]">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFDF9]/85 px-2.5 py-1 shadow-xs ring-1 ring-[#C89B54]/30">
          <Camera className="h-3 w-3 text-[#A83B57]" />
          Photo Slot {meta?.slotCode ?? 'WED'}
        </span>
        <span className="rounded-full bg-[#2C1810]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F4E3D7]">
          {tiers}-Tier
        </span>
      </div>

      {/* Tiered Cake Architectural Illustration */}
      <div className="relative z-10 my-2 flex flex-col items-center">
        <svg
          viewBox="0 0 180 155"
          className={`${compact ? 'h-24 w-28' : 'h-32 w-36'} drop-shadow-sm`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Laurel wreath halo */}
          <path
            d="M36 122C20 96 24 54 54 30"
            stroke="#C89B54"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="3 4"
          />
          <path
            d="M144 122C160 96 156 54 126 30"
            stroke="#C89B54"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="3 4"
          />

          {/* Cake stand */}
          <ellipse cx="90" cy="134" rx="64" ry="8" fill="#E6C587" fillOpacity="0.55" />
          <path
            d="M34 130H146C146 135 128 139 90 139C52 139 34 135 34 130Z"
            fill="#FFFDF9"
            stroke="#4A2B1F"
            strokeWidth="1.8"
          />

          {/* Base tier */}
          <rect
            x="42"
            y="96"
            width="96"
            height="34"
            rx="6"
            fill="#FFFDF9"
            stroke="#4A2B1F"
            strokeWidth="1.8"
          />
          <path
            d="M42 108C52 114 62 114 72 108C82 114 98 114 108 108C118 114 128 114 138 108"
            stroke="#C89B54"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Middle tier */}
          <rect
            x="56"
            y="66"
            width="68"
            height="30"
            rx="5"
            fill="#FFFDF9"
            stroke="#4A2B1F"
            strokeWidth="1.8"
          />
          <path
            d="M56 77C65 82 74 82 83 77C92 82 102 82 111 77C116 80 120 80 124 77"
            stroke="#A83B57"
            strokeOpacity="0.7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Third tier if >= 3 */}
          {tiers >= 3 && (
            <>
              <rect
                x="69"
                y="40"
                width="42"
                height="26"
                rx="4.5"
                fill="#FFFDF9"
                stroke="#4A2B1F"
                strokeWidth="1.8"
              />
              <circle cx="80" cy="53" r="2" fill="#C89B54" />
              <circle cx="90" cy="53" r="2" fill="#C89B54" />
              <circle cx="100" cy="53" r="2" fill="#C89B54" />
            </>
          )}

          {/* Fourth tier crown if >= 4 */}
          {tiers >= 4 && (
            <rect
              x="77"
              y="22"
              width="26"
              height="18"
              rx="4"
              fill="#FFFDF9"
              stroke="#4A2B1F"
              strokeWidth="1.6"
            />
          )}

          {/* Floral / Sparkle topper */}
          <circle
            cx="90"
            cy={tiers >= 4 ? 14 : tiers >= 3 ? 31 : 57}
            r="5.5"
            fill="#F7E0E6"
            stroke="#A83B57"
            strokeWidth="1.5"
          />
          <circle
            cx="82"
            cy={tiers >= 4 ? 17 : tiers >= 3 ? 34 : 60}
            r="3.2"
            fill="#E6C587"
          />
          <circle
            cx="98"
            cy={tiers >= 4 ? 17 : tiers >= 3 ? 34 : 60}
            r="3.2"
            fill="#E6C587"
          />
        </svg>

        <p className="font-display text-lg font-semibold leading-tight text-[#2C1810]">
          {meta?.designStyle ?? 'Bespoke Bridal Tiered Design'}
        </p>
        <p className="mt-0.5 text-xs text-[#6B4A3D]">
          Serves {meta?.servesRange ?? '60 – 150 guests'}
        </p>
      </div>

      {/* Bottom drop-in hint */}
      {!compact && (
        <div className="relative z-10 w-full rounded-xl bg-[#FFFDF9]/85 px-3 py-2 text-left ring-1 ring-[#C89B54]/30">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#966B2B]">
            <Sparkles className="h-3 w-3" />
            Ready For Studio Photography
          </div>
          <p className="mt-0.5 truncate font-mono text-[10px] text-[#5B392B]">
            {meta?.recommendedAssetPath ?? 'public/assets/cakes/wedding-cake.jpeg'}
          </p>
        </div>
      )}
    </div>
  );
}
