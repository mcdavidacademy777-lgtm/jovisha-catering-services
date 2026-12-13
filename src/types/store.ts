export type AssetFolder = 'cakes' | 'desserts' | 'pastries' | 'videos' | 'branding';

export type MediaType = 'image' | 'video';

export interface ScannedMediaAsset {
  id: string;
  folder: AssetFolder;
  fileName: string;
  extension: string;
  mediaType: MediaType;
  publicPath: string;
  src: string;
  sizeBytes: number;
}

export type ProductCategory =
  | 'celebration-birthday'
  | 'graduation-event'
  | 'loaves-parfaits'
  | 'pastries-cookies'
  | 'wedding-tiered';

export interface ProductVariant {
  id: string;
  label: string;
  serves: string;
  priceGhs: number;
}

export interface ProductMediaItem {
  id: string;
  type: MediaType;
  src: string;
  fileName: string;
  caption: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  description: string;
  priceGhs: number;
  unitLabel: string;
  leadTime: string;
  badge?: string;
  flavors: string[];
  tags: string[];
  featured: boolean;
  inStock: boolean;
  isPlaceholder?: boolean;
  placeholderMeta?: {
    slotCode: string;
    recommendedAssetPath: string;
    tierCount: number;
    servesRange: string;
    designStyle: string;
  };
  media: ProductMediaItem[];
  variants: ProductVariant[];
}

export interface VideoReel {
  id: string;
  title: string;
  subtitle: string;
  category: ProductCategory;
  src: string;
  posterPhotoSrc?: string;
  fileName: string;
  folder: AssetFolder;
  linkedProductId?: string;
  priceHighlightGhs?: number;
  highlightTag: string;
}

export interface BagItem {
  id: string;
  productId: string;
  productName: string;
  category: ProductCategory;
  variantId: string;
  variantLabel: string;
  unitPriceGhs: number;
  quantity: number;
  customNote: string;
  customSpecs?: string[];
  isCustomOrder?: boolean;
  thumbnailSrc?: string;
  thumbnailType?: MediaType;
  isPlaceholder?: boolean;
}

export type FulfillmentMethod = 'pickup' | 'delivery';

export type DeliveryZoneId =
  | 'pickup-adenta'
  | 'adenta-madina'
  | 'east-legon-ashaley'
  | 'airport-cantonments-osu'
  | 'tema-spintex'
  | 'greater-accra-other';

export interface DeliveryZone {
  id: DeliveryZoneId;
  label: string;
  feeGhs: number;
  etaLabel: string;
}

export interface OrderDraft {
  id: string;
  draftName: string;
  customerName: string;
  phone: string;
  fulfillment: FulfillmentMethod;
  deliveryZoneId: DeliveryZoneId;
  deliveryAddress: string;
  eventDate: string;
  preferredTime: string;
  promoOrEventNote: string;
  notes: string;
  itemsSnapshot?: BagItem[];
  updatedAt: string;
}

export type CustomEventType =
  | 'Birthday'
  | 'Graduation'
  | 'Wedding & Engagement'
  | 'Corporate / Office Catering'
  | 'Family Gathering';

export type CustomFinishOptionId =
  | 'classic-buttercream'
  | 'edible-photo-print'
  | 'gold-leaf-pearls'
  | 'fondant-sugar-florals';

export interface CustomRequestDraft {
  customerName: string;
  phone: string;
  eventType: CustomEventType;
  fulfillment: FulfillmentMethod;
  deliveryZoneId: DeliveryZoneId;
  deliveryAddress: string;
  eventDate: string;
  guestCount: number;
  cakeTierId: string;
  cateringTrays: Record<string, number>;
  flavorProfiles: string[];
  finishOptionId: CustomFinishOptionId;
  colorTheme: string;
  inscriptionText: string;
  celebrantOrDetails: string;
  referenceProductId: string;
  notes: string;
}

export interface SavedCustomRequest extends CustomRequestDraft {
  id: string;
  estimatedTotalGhs: number;
  status: 'Draft Saved' | 'Added to Bag' | 'Sent to WhatsApp';
  createdAt: string;
  updatedAt: string;
}

export interface BrandInfo {
  name: string;
  shortName: string;
  tagline: string;
  location: string;
  phoneDisplay: string;
  whatsappUrl: string;
  logoSrc: string;
  hours: string;
}
