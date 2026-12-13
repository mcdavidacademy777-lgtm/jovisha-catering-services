import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { BRAND_INFO, INITIAL_PRODUCTS } from '../data/catalog';
import { calculateCustomOrderBreakdown } from '../data/customConfigurator';
import { useLocalStorageState } from './useLocalStorageState';
import type {
  BagItem,
  CustomRequestDraft,
  OrderDraft,
  Product,
  ProductCategory,
  ProductVariant,
  SavedCustomRequest,
} from '../types/store';

export const STORAGE_KEYS = {
  CATALOG: 'jovisha_catalog_v2',
  FAVORITES: 'jovisha_favorites_v1',
  BAG: 'jovisha_shopping_bag_v1',
  ACTIVE_ORDER_DRAFT: 'jovisha_active_order_draft_v2',
  SAVED_ORDER_DRAFTS: 'jovisha_saved_order_drafts_v2',
  ACTIVE_CUSTOM_DRAFT: 'jovisha_active_custom_request_v3',
  SAVED_CUSTOM_REQUESTS: 'jovisha_saved_custom_requests_v3',
} as const;

export function createEmptyOrderDraft(): OrderDraft {
  return {
    id: 'active-draft',
    draftName: '',
    customerName: '',
    phone: '',
    fulfillment: 'delivery',
    deliveryZoneId: 'adenta-madina',
    deliveryAddress: '',
    eventDate: '',
    preferredTime: '11:00',
    promoOrEventNote: '',
    notes: '',
    updatedAt: new Date().toISOString(),
  };
}

export function createEmptyCustomRequestDraft(): CustomRequestDraft {
  return {
    customerName: '',
    phone: '',
    eventType: 'Birthday',
    fulfillment: 'delivery',
    deliveryZoneId: 'adenta-madina',
    deliveryAddress: '',
    eventDate: '',
    guestCount: 35,
    cakeTierId: 'tier-1-8inch',
    cateringTrays: {
      'tray-meat-pies-24': 1,
    },
    flavorProfiles: ['Red Velvet & Cream Cheese', 'Rich Chocolate Fudge'],
    finishOptionId: 'gold-leaf-pearls',
    colorTheme: 'Warm Ivory, Champagne Gold & Berry Rose',
    inscriptionText: '',
    celebrantOrDetails: '',
    referenceProductId: '',
    notes: '',
  };
}

function reconcileCatalog(stored: Product[], fresh: Product[]): Product[] {
  if (!Array.isArray(stored) || stored.length === 0) {
    return fresh;
  }
  const storedById = new Map(stored.map((item) => [item.id, item]));
  const merged = fresh.map((freshItem) => {
    const existing = storedById.get(freshItem.id);
    if (!existing) return freshItem;
    return {
      ...freshItem,
      inStock: existing.inStock,
    };
  });

  const freshIds = new Set(fresh.map((item) => item.id));
  const extraPersisted = stored.filter((item) => !freshIds.has(item.id));
  return [...merged, ...extraPersisted];
}

function reconcileOrderDraft(
  stored: Partial<OrderDraft>,
  fresh: OrderDraft
): OrderDraft {
  return {
    ...fresh,
    ...stored,
    promoOrEventNote: stored.promoOrEventNote ?? '',
  };
}

function reconcileCustomDraft(
  stored: Partial<CustomRequestDraft>,
  fresh: CustomRequestDraft
): CustomRequestDraft {
  return {
    ...fresh,
    ...stored,
    cateringTrays:
      stored.cateringTrays && typeof stored.cateringTrays === 'object'
        ? stored.cateringTrays
        : fresh.cateringTrays,
    flavorProfiles: Array.isArray(stored.flavorProfiles)
      ? stored.flavorProfiles
      : fresh.flavorProfiles,
  };
}

interface ToastMessage {
  id: string;
  text: string;
}

interface StoreContextValue {
  products: Product[];
  favorites: string[];
  bag: BagItem[];
  activeOrderDraft: OrderDraft;
  savedOrderDrafts: OrderDraft[];
  activeCustomDraft: CustomRequestDraft;
  savedCustomRequests: SavedCustomRequest[];
  isBagOpen: boolean;
  toast: ToastMessage | null;
  lastAddedAt: number;
  setIsBagOpen: (open: boolean) => void;
  showToast: (text: string) => void;
  toggleFavorite: (productId: string) => void;
  addToBag: (
    product: Product,
    variant: ProductVariant,
    quantity?: number,
    customNote?: string
  ) => void;
  addCustomOrderToBag: (draft?: CustomRequestDraft) => SavedCustomRequest | null;
  updateBagItemQuantity: (bagItemId: string, delta: number) => void;
  updateBagItemNote: (bagItemId: string, note: string) => void;
  removeBagItem: (bagItemId: string) => void;
  clearBag: () => void;
  updateActiveOrderDraft: (patch: Partial<OrderDraft>) => void;
  saveCurrentOrderDraft: (customTitle?: string) => OrderDraft;
  loadSavedOrderDraft: (draftId: string) => void;
  deleteSavedOrderDraft: (draftId: string) => void;
  updateActiveCustomDraft: (patch: Partial<CustomRequestDraft>) => void;
  prefillCustomRequestFromProduct: (product: Product) => void;
  saveCustomRequest: (status?: SavedCustomRequest['status']) => SavedCustomRequest;
  markCustomRequestSent: (requestId: string) => void;
  deleteCustomRequest: (requestId: string) => void;
  resetActiveCustomDraft: () => void;
  resetCatalog: () => void;
  bagCount: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, , resetCatalog] = useLocalStorageState<Product[]>(
    STORAGE_KEYS.CATALOG,
    INITIAL_PRODUCTS,
    reconcileCatalog
  );

  const [favorites, setFavorites] = useLocalStorageState<string[]>(
    STORAGE_KEYS.FAVORITES,
    []
  );

  const [bag, setBag] = useLocalStorageState<BagItem[]>(STORAGE_KEYS.BAG, []);

  const [activeOrderDraft, setActiveOrderDraft] =
    useLocalStorageState<OrderDraft>(
      STORAGE_KEYS.ACTIVE_ORDER_DRAFT,
      createEmptyOrderDraft,
      reconcileOrderDraft
    );

  const [savedOrderDrafts, setSavedOrderDrafts] = useLocalStorageState<
    OrderDraft[]
  >(STORAGE_KEYS.SAVED_ORDER_DRAFTS, []);

  const [activeCustomDraft, setActiveCustomDraft, resetActiveCustomDraft] =
    useLocalStorageState<CustomRequestDraft>(
      STORAGE_KEYS.ACTIVE_CUSTOM_DRAFT,
      createEmptyCustomRequestDraft,
      reconcileCustomDraft
    );

  const [savedCustomRequests, setSavedCustomRequests] = useLocalStorageState<
    SavedCustomRequest[]
  >(STORAGE_KEYS.SAVED_CUSTOM_REQUESTS, []);

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [lastAddedAt, setLastAddedAt] = useState(0);

  const showToast = useCallback((text: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3400);
  }, []);

  const toggleFavorite = useCallback(
    (productId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        showToast(
          exists ? 'Removed from saved favorites' : 'Saved to your favorites'
        );
        return exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
      });
    },
    [setFavorites, showToast]
  );

  const addToBag = useCallback(
    (
      product: Product,
      variant: ProductVariant,
      quantity = 1,
      customNote = ''
    ) => {
      const normalizedNote = customNote.trim();
      const primaryMedia = product.media[0];
      const compositeId = `${product.id}__${variant.id}__${normalizedNote.toLowerCase()}`;

      setBag((prev) => {
        const existingIndex = prev.findIndex((item) => item.id === compositeId);
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }

        const nextItem: BagItem = {
          id: compositeId,
          productId: product.id,
          productName: product.name,
          category: product.category,
          variantId: variant.id,
          variantLabel: variant.label,
          unitPriceGhs: variant.priceGhs,
          quantity,
          customNote: normalizedNote,
          thumbnailSrc: primaryMedia?.src,
          thumbnailType: primaryMedia?.type,
          isPlaceholder: product.isPlaceholder,
        };
        return [nextItem, ...prev];
      });

      setLastAddedAt(Date.now());
      showToast(`Added ${product.name} (${variant.label}) to your bag`);
    },
    [setBag, showToast]
  );

  const saveCustomRequestRecord = useCallback(
    (
      draft: CustomRequestDraft,
      status: SavedCustomRequest['status']
    ): SavedCustomRequest => {
      const breakdown = calculateCustomOrderBreakdown(draft);
      const now = new Date().toISOString();
      const saved: SavedCustomRequest = {
        ...draft,
        id: `custom-${Date.now()}`,
        estimatedTotalGhs: breakdown.grandTotalGhs,
        status,
        createdAt: now,
        updatedAt: now,
      };
      setSavedCustomRequests((prev) => [saved, ...prev].slice(0, 15));
      return saved;
    },
    [setSavedCustomRequests]
  );

  const addCustomOrderToBag = useCallback(
    (sourceDraft?: CustomRequestDraft): SavedCustomRequest | null => {
      const draft = sourceDraft ?? activeCustomDraft;
      const breakdown = calculateCustomOrderBreakdown(draft);

      if (!breakdown.hasAnySelection) {
        showToast('Please select a cake tier or at least one catering tray first');
        return null;
      }

      const refProduct = products.find((p) => p.id === draft.referenceProductId);
      const refThumb =
        refProduct?.media.find((m) => m.type === 'image')?.src ??
        breakdown.trayLines[0]?.tray.thumbnailSrc ??
        BRAND_INFO.logoSrc;

      const specs: string[] = [
        `Occasion: ${draft.eventType} (${draft.guestCount} guests)`,
      ];
      if (breakdown.cakeBaseGhs > 0) {
        specs.push(`Cake: ${breakdown.cakeOption.label}`);
        specs.push(`Finish: ${breakdown.finishOption.label}`);
        if (draft.flavorProfiles.length > 0) {
          specs.push(`Flavors: ${draft.flavorProfiles.join(', ')}`);
        }
        if (draft.colorTheme.trim()) {
          specs.push(`Theme: ${draft.colorTheme.trim()}`);
        }
      }
      if (breakdown.trayLines.length > 0) {
        specs.push(
          `Trays: ${breakdown.trayLines
            .map((line) => `${line.quantity}× ${line.tray.name}`)
            .join(', ')}`
        );
      }
      if (draft.celebrantOrDetails.trim()) {
        specs.push(`Event Details: ${draft.celebrantOrDetails.trim()}`);
      }
      if (draft.notes.trim()) {
        specs.push(`Notes: ${draft.notes.trim()}`);
      }

      const categoryMap: Record<CustomRequestDraft['eventType'], ProductCategory> =
        {
          Birthday: 'celebration-birthday',
          Graduation: 'graduation-event',
          'Wedding & Engagement': 'wedding-tiered',
          'Corporate / Office Catering': 'pastries-cookies',
          'Family Gathering': 'loaves-parfaits',
        };

      const titleParts: string[] = [];
      if (breakdown.cakeBaseGhs > 0) {
        titleParts.push(breakdown.cakeOption.shortLabel);
      }
      if (breakdown.trayLines.length > 0) {
        const totalTrays = breakdown.trayLines.reduce(
          (acc, line) => acc + line.quantity,
          0
        );
        titleParts.push(
          `${totalTrays} Catering Tray${totalTrays === 1 ? '' : 's'}`
        );
      }

      const customBagItem: BagItem = {
        id: `custom-bag-${Date.now()}`,
        productId: `custom-${draft.eventType.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        productName: `Custom ${draft.eventType} Order`,
        category: categoryMap[draft.eventType],
        variantId: `${draft.cakeTierId}-${draft.finishOptionId}`,
        variantLabel: `${titleParts.join(' + ')} · ${draft.guestCount} Guests`,
        unitPriceGhs: breakdown.itemsSubtotalGhs,
        quantity: 1,
        customNote: draft.inscriptionText.trim(),
        customSpecs: specs,
        isCustomOrder: true,
        thumbnailSrc: refThumb,
        thumbnailType: 'image',
      };

      setBag((prev) => [customBagItem, ...prev]);

      // Sync customer & fulfillment info into active checkout draft if filled
      setActiveOrderDraft((prev) => ({
        ...prev,
        customerName: draft.customerName.trim() || prev.customerName,
        phone: draft.phone.trim() || prev.phone,
        fulfillment: draft.fulfillment,
        deliveryZoneId:
          draft.fulfillment === 'pickup' ? 'pickup-adenta' : draft.deliveryZoneId,
        deliveryAddress: draft.deliveryAddress.trim() || prev.deliveryAddress,
        eventDate: draft.eventDate || prev.eventDate,
        promoOrEventNote:
          prev.promoOrEventNote ||
          `${draft.eventType}${
            draft.celebrantOrDetails.trim()
              ? ` — ${draft.celebrantOrDetails.trim()}`
              : ''
          }`,
        updatedAt: new Date().toISOString(),
      }));

      const saved = saveCustomRequestRecord(draft, 'Added to Bag');
      setLastAddedAt(Date.now());
      showToast(`Added Custom ${draft.eventType} Order to your bag`);
      return saved;
    },
    [
      activeCustomDraft,
      products,
      saveCustomRequestRecord,
      setActiveOrderDraft,
      setBag,
      showToast,
    ]
  );

  const updateBagItemQuantity = useCallback(
    (bagItemId: string, delta: number) => {
      setBag((prev) =>
        prev
          .map((item) =>
            item.id === bagItemId
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    [setBag]
  );

  const updateBagItemNote = useCallback(
    (bagItemId: string, note: string) => {
      setBag((prev) =>
        prev.map((item) =>
          item.id === bagItemId ? { ...item, customNote: note } : item
        )
      );
    },
    [setBag]
  );

  const removeBagItem = useCallback(
    (bagItemId: string) => {
      setBag((prev) => prev.filter((item) => item.id !== bagItemId));
      showToast('Item removed from bag');
    },
    [setBag, showToast]
  );

  const clearBag = useCallback(() => {
    setBag([]);
    showToast('Shopping bag cleared');
  }, [setBag, showToast]);

  const updateActiveOrderDraft = useCallback(
    (patch: Partial<OrderDraft>) => {
      setActiveOrderDraft((prev) => ({
        ...prev,
        ...patch,
        updatedAt: new Date().toISOString(),
      }));
    },
    [setActiveOrderDraft]
  );

  const saveCurrentOrderDraft = useCallback(
    (customTitle?: string): OrderDraft => {
      const now = new Date().toISOString();
      const generatedName =
        customTitle?.trim() ||
        activeOrderDraft.draftName.trim() ||
        `${activeOrderDraft.customerName.trim() || 'Jovisha'} Order Draft (${
          bag.length
        } item${bag.length === 1 ? '' : 's'})`;

      const snapshot: OrderDraft = {
        ...activeOrderDraft,
        id: `draft-${Date.now()}`,
        draftName: generatedName,
        itemsSnapshot: bag.map((item) => ({
          ...item,
          customSpecs: item.customSpecs ? [...item.customSpecs] : undefined,
        })),
        updatedAt: now,
      };

      setSavedOrderDrafts((prev) => [snapshot, ...prev].slice(0, 12));
      showToast(`Saved order draft "${generatedName}" locally`);
      return snapshot;
    },
    [activeOrderDraft, bag, setSavedOrderDrafts, showToast]
  );

  const loadSavedOrderDraft = useCallback(
    (draftId: string) => {
      const target = savedOrderDrafts.find((draft) => draft.id === draftId);
      if (!target) return;
      setActiveOrderDraft({
        ...target,
        id: 'active-draft',
        updatedAt: new Date().toISOString(),
      });
      if (target.itemsSnapshot && target.itemsSnapshot.length > 0) {
        setBag(target.itemsSnapshot);
      }
      showToast(`Restored draft "${target.draftName}"`);
    },
    [savedOrderDrafts, setActiveOrderDraft, setBag, showToast]
  );

  const deleteSavedOrderDraft = useCallback(
    (draftId: string) => {
      setSavedOrderDrafts((prev) => prev.filter((draft) => draft.id !== draftId));
      showToast('Order draft deleted');
    },
    [setSavedOrderDrafts, showToast]
  );

  const updateActiveCustomDraft = useCallback(
    (patch: Partial<CustomRequestDraft>) => {
      setActiveCustomDraft((prev) => ({
        ...prev,
        ...patch,
      }));
    },
    [setActiveCustomDraft]
  );

  const prefillCustomRequestFromProduct = useCallback(
    (product: Product) => {
      const isWedding = product.category === 'wedding-tiered';
      const isGraduation = product.category === 'graduation-event';
      const isCatering = product.category === 'pastries-cookies';
      const isLoafOrParfait = product.category === 'loaves-parfaits';

      const mappedTierId = isWedding
        ? product.placeholderMeta?.tierCount === 4
          ? 'tier-4-grand'
          : product.placeholderMeta?.tierCount === 3
            ? 'tier-3-royal'
            : 'tier-2-bridal'
        : isGraduation
          ? 'tier-1-sheet'
          : isCatering || isLoafOrParfait
            ? 'none'
            : 'tier-1-8inch';

      const mappedTrays: Record<string, number> = isCatering
        ? { 'tray-meat-pies-24': 1, 'tray-pastries-cookies-30': 1 }
        : isLoafOrParfait
          ? { 'tray-loaf-quartet': 1, 'tray-parfait-cups-20': 1 }
          : {};

      setActiveCustomDraft((prev) => ({
        ...prev,
        eventType: isWedding
          ? 'Wedding & Engagement'
          : isGraduation
            ? 'Graduation'
            : isCatering
              ? 'Corporate / Office Catering'
              : isLoafOrParfait
                ? 'Family Gathering'
                : 'Birthday',
        cakeTierId: mappedTierId,
        cateringTrays:
          Object.keys(mappedTrays).length > 0 ? mappedTrays : prev.cateringTrays,
        guestCount: isWedding
          ? product.placeholderMeta?.tierCount === 4
            ? 200
            : product.placeholderMeta?.tierCount === 3
              ? 120
              : 60
          : prev.guestCount,
        referenceProductId: product.id,
        notes: `Inspired by ${product.name} (${product.subtitle}).`,
      }));
      showToast(`Loaded "${product.name}" into Custom Studio`);
    },
    [setActiveCustomDraft, showToast]
  );

  const saveCustomRequest = useCallback(
    (status: SavedCustomRequest['status'] = 'Draft Saved'): SavedCustomRequest => {
      const saved = saveCustomRequestRecord(activeCustomDraft, status);
      showToast(
        status === 'Sent to WhatsApp'
          ? 'Bespoke quote saved & opened in WhatsApp'
          : 'Custom cake/catering request saved locally'
      );
      return saved;
    },
    [activeCustomDraft, saveCustomRequestRecord, showToast]
  );

  const markCustomRequestSent = useCallback(
    (requestId: string) => {
      setSavedCustomRequests((prev) =>
        prev.map((req) =>
          req.id === requestId
            ? {
                ...req,
                status: 'Sent to WhatsApp',
                updatedAt: new Date().toISOString(),
              }
            : req
        )
      );
    },
    [setSavedCustomRequests]
  );

  const deleteCustomRequest = useCallback(
    (requestId: string) => {
      setSavedCustomRequests((prev) => prev.filter((req) => req.id !== requestId));
      showToast('Custom request removed');
    },
    [setSavedCustomRequests, showToast]
  );

  const bagCount = useMemo(
    () => bag.reduce((total, item) => total + item.quantity, 0),
    [bag]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      favorites,
      bag,
      activeOrderDraft,
      savedOrderDrafts,
      activeCustomDraft,
      savedCustomRequests,
      isBagOpen,
      toast,
      lastAddedAt,
      setIsBagOpen,
      showToast,
      toggleFavorite,
      addToBag,
      addCustomOrderToBag,
      updateBagItemQuantity,
      updateBagItemNote,
      removeBagItem,
      clearBag,
      updateActiveOrderDraft,
      saveCurrentOrderDraft,
      loadSavedOrderDraft,
      deleteSavedOrderDraft,
      updateActiveCustomDraft,
      prefillCustomRequestFromProduct,
      saveCustomRequest,
      markCustomRequestSent,
      deleteCustomRequest,
      resetActiveCustomDraft,
      resetCatalog,
      bagCount,
    }),
    [
      products,
      favorites,
      bag,
      activeOrderDraft,
      savedOrderDrafts,
      activeCustomDraft,
      savedCustomRequests,
      isBagOpen,
      toast,
      lastAddedAt,
      showToast,
      toggleFavorite,
      addToBag,
      addCustomOrderToBag,
      updateBagItemQuantity,
      updateBagItemNote,
      removeBagItem,
      clearBag,
      updateActiveOrderDraft,
      saveCurrentOrderDraft,
      loadSavedOrderDraft,
      deleteSavedOrderDraft,
      updateActiveCustomDraft,
      prefillCustomRequestFromProduct,
      saveCustomRequest,
      markCustomRequestSent,
      deleteCustomRequest,
      resetActiveCustomDraft,
      resetCatalog,
      bagCount,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
