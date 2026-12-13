import { getDeliveryZone } from '../utils/format';
import type {
  CustomEventType,
  CustomFinishOptionId,
  CustomRequestDraft,
} from '../types/store';

export interface EventOccasionOption {
  id: CustomEventType;
  label: string;
  tagline: string;
  detailLabel: string;
  detailPlaceholder: string;
  inscriptionPlaceholder: string;
}

export const CUSTOM_EVENT_OCCASIONS: EventOccasionOption[] = [
  {
    id: 'Birthday',
    label: 'Birthday',
    tagline: 'Kids themes, milestone 30th/50th/80th & surprise parties',
    detailLabel: 'Celebrant Name & Age',
    detailPlaceholder: 'e.g. Nyra turning 5 / Nana Ama @ 60',
    inscriptionPlaceholder: 'e.g. "Happy 5th Birthday Nyra!"',
  },
  {
    id: 'Graduation',
    label: 'Graduation',
    tagline: 'University, SHS & academy crests with gold leaf trim',
    detailLabel: 'Graduate Name & School / Class',
    detailPlaceholder: 'e.g. Kwame Boateng · Class of 2025, Legon',
    inscriptionPlaceholder: 'e.g. "Congratulations Class of 2025!"',
  },
  {
    id: 'Wedding & Engagement',
    label: 'Wedding & Engagement',
    tagline: '2 to 4 tier bridal centerpieces & traditional ceremonies',
    detailLabel: 'Couple Names / Ceremony Title',
    detailPlaceholder: 'e.g. Akosua & Kojo · Traditional & White Wedding',
    inscriptionPlaceholder: 'e.g. "Mr. & Mrs. Mensah · Forever Begins"',
  },
  {
    id: 'Corporate / Office Catering',
    label: 'Corporate / Office Catering',
    tagline: 'Branded sheet cakes, loaf boxes, parfaits & meat pie trays',
    detailLabel: 'Company / Department & Occasion',
    detailPlaceholder: 'e.g. East Legon Tech Hub · Q4 Staff Appreciation',
    inscriptionPlaceholder: 'e.g. "Celebrating 10 Years of Excellence"',
  },
  {
    id: 'Family Gathering',
    label: 'Family Gathering',
    tagline: 'Sunday brunches, baby showers, naming ceremonies & church hampers',
    detailLabel: 'Family / Occasion Details',
    detailPlaceholder: 'e.g. Adenta Family Thanksgiving & Outdooring',
    inscriptionPlaceholder: 'e.g. "Welcome Baby Kofi · God Bless You"',
  },
];

export interface CakeTierOption {
  id: string;
  label: string;
  shortLabel: string;
  dimensions: string;
  servesCount: number;
  servesLabel: string;
  priceGhs: number;
  recommendedFor?: CustomEventType[];
}

export const CAKE_TIER_OPTIONS: CakeTierOption[] = [
  {
    id: 'none',
    label: 'Catering Trays Only (No Cake)',
    shortLabel: 'No Cake',
    dimensions: 'Pastries, loaves & parfaits',
    servesCount: 0,
    servesLabel: 'Select trays below',
    priceGhs: 0,
  },
  {
    id: 'tier-1-8inch',
    label: 'Single Tier 8" Celebration Cake',
    shortLabel: '1-Tier 8"',
    dimensions: '8" Double Layer',
    servesCount: 18,
    servesLabel: '14 – 18 guests',
    priceGhs: 520,
  },
  {
    id: 'tier-1-sheet',
    label: 'Graduation / Event Square Sheet Cake',
    shortLabel: '10"×10" Sheet',
    dimensions: '10" × 10" Square Sheet',
    servesCount: 32,
    servesLabel: '25 – 32 guests',
    priceGhs: 680,
  },
  {
    id: 'tier-2-bridal',
    label: '2-Tier Celebration / Bridal Cake',
    shortLabel: '2-Tier',
    dimensions: '6" + 9" Stacked Tiers',
    servesCount: 65,
    servesLabel: '50 – 70 guests',
    priceGhs: 2400,
  },
  {
    id: 'tier-3-royal',
    label: '3-Tier Royal Wedding Centerpiece',
    shortLabel: '3-Tier',
    dimensions: '6" + 9" + 12" Stacked Tiers',
    servesCount: 140,
    servesLabel: '100 – 150 guests',
    priceGhs: 4200,
  },
  {
    id: 'tier-4-grand',
    label: '4-Tier Grand Champagne Cascade',
    shortLabel: '4-Tier',
    dimensions: '6" + 8" + 10" + 14" Grand Tiers',
    servesCount: 230,
    servesLabel: '180 – 250 guests',
    priceGhs: 6800,
  },
];

export interface CateringTrayOption {
  id: string;
  name: string;
  unitLabel: string;
  servesCount: number;
  priceGhs: number;
  thumbnailSrc: string;
}

export const CATERING_TRAY_OPTIONS: CateringTrayOption[] = [
  {
    id: 'tray-meat-pies-24',
    name: 'Golden Ghanaian Meat Pies Tray',
    unitLabel: '24 Oven-Fresh Pies',
    servesCount: 20,
    priceGhs: 350,
    thumbnailSrc: '/assets/pastries/golden-meat-pies-tray.jpeg',
  },
  {
    id: 'tray-loaf-quartet',
    name: 'Assorted Gourmet Loaf Cakes Quartet',
    unitLabel: '4 Sealed Bakery Loaves',
    servesCount: 28,
    priceGhs: 350,
    thumbnailSrc: '/assets/cakes/assorted-loaf-cakes-tray.jpeg',
  },
  {
    id: 'tray-parfait-cups-20',
    name: 'Chilled Cake Parfait Cups Tray',
    unitLabel: '20 Dome-Lid Dessert Cups',
    servesCount: 20,
    priceGhs: 980,
    thumbnailSrc: '/assets/desserts/chocolate-cream-cake-parfait-cup.jpeg',
  },
  {
    id: 'tray-pastries-cookies-30',
    name: 'Swirled Butter Pastries & Cookies Platter',
    unitLabel: '30 Artisan Pieces',
    servesCount: 24,
    priceGhs: 240,
    thumbnailSrc: '/assets/pastries/assorted-savory-pastries-box.jpeg',
  },
];

export const FLAVOR_PROFILE_OPTIONS: string[] = [
  'Red Velvet & Cream Cheese',
  'Rich Chocolate Fudge',
  'Madagascar Vanilla Bean',
  'Spiced Ghanaian Fruit Cake',
  'Citrus Orange & Cherry',
  'Banana & Nutmeg Spice',
  'Strawberry Berry Compote',
  'Vanilla Confetti Swirl',
];

export interface FinishOption {
  id: CustomFinishOptionId;
  label: string;
  description: string;
  priceGhs: number;
}

export const FINISH_OPTIONS: FinishOption[] = [
  {
    id: 'classic-buttercream',
    label: 'Whipped Silk Buttercream',
    description: 'Smooth buttercream piping & standard scripted inscription',
    priceGhs: 0,
  },
  {
    id: 'edible-photo-print',
    label: 'Custom Edible Photo / School Crest Print',
    description: 'High-resolution edible wafer artwork, portrait, or crest',
    priceGhs: 90,
  },
  {
    id: 'gold-leaf-pearls',
    label: '24K Gold Leaf, Pearls & Acrylic Topper',
    description: 'Edible gold leaf, dragee pearls & custom gold topper',
    priceGhs: 140,
  },
  {
    id: 'fondant-sugar-florals',
    label: 'Satin Fondant & Handcrafted Florals',
    description: 'Climate-stable satin fondant finish with floral accents',
    priceGhs: 280,
  },
];

export interface ThemeColorSwatch {
  name: string;
  swatches: [string, string, string];
}

export const THEME_COLOR_SWATCHES: ThemeColorSwatch[] = [
  { name: 'Warm Ivory, Champagne Gold & Berry Rose', swatches: ['#FAF5EE', '#C89B54', '#A83B57'] },
  { name: 'Royal Blue, Crisp White & Gold Leaf', swatches: ['#1D4ED8', '#FFFFFF', '#D4A548'] },
  { name: 'Lavender Blush, Pink & Pearl', swatches: ['#B888D1', '#EC6D9B', '#FFFDF9'] },
  { name: 'Cocoa Espresso, Caramel & Champagne', swatches: ['#2C1810', '#B67B4B', '#E6C587'] },
  { name: 'Kente Emerald, Regal Gold & Ivory', swatches: ['#166534', '#D4AF37', '#FAF5EE'] },
  { name: 'Ruby Red, Snow White & Cobalt', swatches: ['#DC2626', '#FFFFFF', '#2563EB'] },
];

export interface CustomOrderBreakdown {
  cakeOption: CakeTierOption;
  finishOption: FinishOption;
  cakeBaseGhs: number;
  finishSurchargeGhs: number;
  trayLines: {
    tray: CateringTrayOption;
    quantity: number;
    lineTotalGhs: number;
  }[];
  traysSubtotalGhs: number;
  itemsSubtotalGhs: number;
  deliveryFeeGhs: number;
  grandTotalGhs: number;
  costPerGuestGhs: number;
  estimatedServings: number;
  hasAnySelection: boolean;
}

export function calculateCustomOrderBreakdown(
  draft: CustomRequestDraft
): CustomOrderBreakdown {
  const cakeOption =
    CAKE_TIER_OPTIONS.find((item) => item.id === draft.cakeTierId) ??
    CAKE_TIER_OPTIONS[1];
  const finishOption =
    FINISH_OPTIONS.find((item) => item.id === draft.finishOptionId) ??
    FINISH_OPTIONS[0];

  const cakeBaseGhs = cakeOption.priceGhs;
  // Finish surcharge only applies if a cake tier is selected
  const finishSurchargeGhs = cakeBaseGhs > 0 ? finishOption.priceGhs : 0;

  const trayLines = CATERING_TRAY_OPTIONS.map((tray) => {
    const quantity = Math.max(0, Number(draft.cateringTrays?.[tray.id] ?? 0));
    return {
      tray,
      quantity,
      lineTotalGhs: quantity * tray.priceGhs,
    };
  }).filter((line) => line.quantity > 0);

  const traysSubtotalGhs = trayLines.reduce(
    (sum, line) => sum + line.lineTotalGhs,
    0
  );

  const itemsSubtotalGhs = cakeBaseGhs + finishSurchargeGhs + traysSubtotalGhs;
  const hasAnySelection = itemsSubtotalGhs > 0;

  const zone = getDeliveryZone(
    draft.fulfillment === 'pickup' ? 'pickup-adenta' : draft.deliveryZoneId
  );
  const deliveryFeeGhs = hasAnySelection ? zone.feeGhs : 0;
  const grandTotalGhs = itemsSubtotalGhs + deliveryFeeGhs;

  const safeGuests = Math.max(1, draft.guestCount || 1);
  const costPerGuestGhs = Math.round(grandTotalGhs / safeGuests);

  const estimatedServings =
    cakeOption.servesCount +
    trayLines.reduce(
      (sum, line) => sum + line.tray.servesCount * line.quantity,
      0
    );

  return {
    cakeOption,
    finishOption,
    cakeBaseGhs,
    finishSurchargeGhs,
    trayLines,
    traysSubtotalGhs,
    itemsSubtotalGhs,
    deliveryFeeGhs,
    grandTotalGhs,
    costPerGuestGhs,
    estimatedServings,
    hasAnySelection,
  };
}
