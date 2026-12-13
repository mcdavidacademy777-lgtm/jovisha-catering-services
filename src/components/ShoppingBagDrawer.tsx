import {
  BookmarkPlus,
  Check,
  Copy,
  Eye,
  EyeOff,
  FileClock,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../hooks/useStore';
import {
  buildWhatsAppOrderMessage,
  calculateBagSubtotal,
  createWhatsAppUrl,
  DELIVERY_ZONES,
  formatGhs,
  formatShortDateTime,
  getDeliveryZone,
} from '../utils/format';
import { Tilt3DCard } from './Tilt3DCard';
import type { DeliveryZoneId } from '../types/store';

export function ShoppingBagDrawer() {
  const {
    bag,
    isBagOpen,
    setIsBagOpen,
    activeOrderDraft,
    savedOrderDrafts,
    updateBagItemQuantity,
    updateBagItemNote,
    removeBagItem,
    clearBag,
    updateActiveOrderDraft,
    saveCurrentOrderDraft,
    loadSavedOrderDraft,
    deleteSavedOrderDraft,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'bag' | 'drafts'>('bag');
  const [copied, setCopied] = useState(false);
  const [showReceiptPreview, setShowReceiptPreview] = useState(false);
  const [draftLabelInput, setDraftLabelInput] = useState('');

  useEffect(() => {
    if (!isBagOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsBagOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBagOpen, setIsBagOpen]);

  if (!isBagOpen) return null;

  const totalItemsCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = calculateBagSubtotal(bag);
  const selectedZone = getDeliveryZone(
    activeOrderDraft.fulfillment === 'pickup'
      ? 'pickup-adenta'
      : activeOrderDraft.deliveryZoneId
  );
  const deliveryFee = bag.length > 0 ? selectedZone.feeGhs : 0;
  const totalGhs = subtotal + deliveryFee;

  const formattedOrderText = buildWhatsAppOrderMessage(bag, activeOrderDraft);
  const whatsappOrderHref = createWhatsAppUrl(formattedOrderText);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedOrderText);
      setCopied(true);
      showToast('WhatsApp receipt copied to clipboard');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Could not copy automatically — please use WhatsApp checkout');
    }
  };

  const handleSaveDraft = () => {
    saveCurrentOrderDraft(draftLabelInput);
    setDraftLabelInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2C1810]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="3D Shopping Bag and WhatsApp Checkout"
      onClick={() => setIsBagOpen(false)}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-up flex h-full w-full max-w-xl flex-col border-l border-[#C89B54]/35 bg-[#FAF5EE] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C89B54]/25 bg-gradient-to-r from-[#2C1810] via-[#3A2117] to-[#2C1810] px-6 py-4 text-[#FAF5EE]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6C587]/16 text-[#E6C587] ring-1 ring-[#E6C587]/35">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold leading-tight text-[#FAF5EE]">
                Bakery Bag &amp; WhatsApp Checkout
              </h2>
              <p className="text-[11px] text-[#EED0C2]/80">
                Adenta, Accra · Direct WhatsApp Dispatch (+233 24 652 1157)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsBagOpen(false)}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF5EE]/10 text-[#FAF5EE] transition-colors hover:bg-[#A83B57]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Navigation Tabs */}
        <div className="grid grid-cols-2 gap-2 border-b border-[#C89B54]/25 bg-[#FFFDF9] px-6 py-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('bag')}
            className={`cursor-pointer rounded-full py-2 text-xs font-semibold transition-all ${
              activeTab === 'bag'
                ? 'bg-[#2C1810] text-[#FAF5EE] shadow-sm'
                : 'text-[#624336] hover:bg-[#FAF5EE] hover:text-[#2C1810]'
            }`}
          >
            Active Bag &amp; Checkout ({totalItemsCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('drafts')}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold transition-all ${
              activeTab === 'drafts'
                ? 'bg-[#2C1810] text-[#FAF5EE] shadow-sm'
                : 'text-[#624336] hover:bg-[#FAF5EE] hover:text-[#2C1810]'
            }`}
          >
            <FileClock className="h-3.5 w-3.5" />
            <span>Saved Drafts ({savedOrderDrafts.length})</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {activeTab === 'bag' ? (
            <>
              {bag.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#C89B54]/50 bg-[#FFFDF9] px-6 py-12 text-center shadow-xs">
                  <ShoppingBag className="mx-auto h-10 w-10 text-[#C89B54]" />
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#2C1810]">
                    Your bakery bag is empty
                  </h3>
                  <p className="mt-1.5 text-xs text-[#6B4A3D]">
                    Add celebration cakes, chilled parfaits, flaky meat pies, or
                    build a custom package in our Catering Studio.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsBagOpen(false)}
                    className="mt-5 cursor-pointer rounded-full bg-[#2C1810] px-5 py-2.5 text-xs font-semibold text-[#FAF5EE]"
                  >
                    Explore Menu
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#725042]">
                      Tactile Order Items ({bag.length})
                    </p>
                    <button
                      type="button"
                      onClick={clearBag}
                      className="cursor-pointer text-xs font-semibold text-[#A83B57] hover:underline"
                    >
                      Clear Bag
                    </button>
                  </div>

                  {/* Tactile 3D Bag Item Cards */}
                  <ul className="mt-3 space-y-3.5">
                    {bag.map((item) => (
                      <li key={item.id}>
                        <Tilt3DCard
                          maxTilt={4}
                          scale={1.008}
                          className="rounded-2xl border border-[#C89B54]/30 bg-[#FFFDF9] p-3.5 shadow-patisserie"
                        >
                          <div className="flex gap-3.5">
                            <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-xl bg-[#F3E2D8] ring-1 ring-[#C89B54]/25">
                              {item.thumbnailSrc &&
                              item.thumbnailType === 'image' ? (
                                <img
                                  src={item.thumbnailSrc}
                                  alt={item.productName}
                                  className="h-full w-full object-cover"
                                />
                              ) : item.thumbnailSrc &&
                                item.thumbnailType === 'video' ? (
                                <video
                                  src={item.thumbnailSrc}
                                  muted
                                  playsInline
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center font-display text-xs font-bold text-[#966B2B]">
                                  Tiered
                                </div>
                              )}
                              {item.isCustomOrder && (
                                <span className="absolute bottom-1 left-1 rounded-full bg-[#A83B57] px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                                  Custom
                                </span>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-bold text-[#2C1810]">
                                    {item.productName}
                                  </p>
                                  <p className="text-xs text-[#725042]">
                                    {item.variantLabel}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeBagItem(item.id)}
                                  aria-label={`Remove ${item.productName}`}
                                  className="cursor-pointer rounded-full p-1 text-[#8B6B5E] transition-colors hover:bg-[#F7E0E6] hover:text-[#A83B57]"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>

                              {/* Custom Configurator Specification Chips */}
                              {item.customSpecs &&
                                item.customSpecs.length > 0 && (
                                  <div className="mt-2 flex flex-wrap gap-1">
                                    {item.customSpecs.map((spec) => (
                                      <span
                                        key={spec}
                                        className="rounded-md bg-[#FAF5EE] px-2 py-0.5 text-[10px] font-medium text-[#5C3D30] ring-1 ring-[#C89B54]/25"
                                      >
                                        {spec}
                                      </span>
                                    ))}
                                  </div>
                                )}

                              <div className="mt-2.5 flex items-center justify-between">
                                <div className="inline-flex items-center rounded-full border border-[#C89B54]/35 bg-[#FAF5EE] p-0.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateBagItemQuantity(item.id, -1)
                                    }
                                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#2C1810] transition-colors hover:bg-white"
                                    aria-label="Decrease item quantity"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="min-w-8 text-center text-xs font-bold text-[#2C1810]">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateBagItemQuantity(item.id, 1)
                                    }
                                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#2C1810] transition-colors hover:bg-white"
                                    aria-label="Increase item quantity"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>

                                <div className="text-right">
                                  <span className="text-sm font-bold text-[#2C1810]">
                                    {formatGhs(item.unitPriceGhs * item.quantity)}
                                  </span>
                                  {item.quantity > 1 && (
                                    <p className="text-[10px] text-[#725042]">
                                      {formatGhs(item.unitPriceGhs)} each
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Inline Inscription / Note Editing */}
                          <div className="mt-2.5">
                            <input
                              type="text"
                              value={item.customNote}
                              onChange={(e) =>
                                updateBagItemNote(item.id, e.target.value)
                              }
                              aria-label={`Inscription or custom note for ${item.productName}`}
                              placeholder="Edit cake inscription, topper text, or flavor note..."
                              className="w-full rounded-xl border border-[#C89B54]/25 bg-[#FAF5EE]/75 px-3 py-1.5 text-xs text-[#2C1810] placeholder:text-[#96796C] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                            />
                          </div>
                        </Tilt3DCard>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* Checkout & Fulfillment Details (Auto-persisted in localStorage) */}
              <div className="mt-6 rounded-3xl border border-[#C89B54]/30 bg-[#FFFDF9] p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#966B2B]">
                    Pickup, Delivery &amp; Event Details
                  </p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#725042]">
                    <Sparkles className="h-3 w-3 text-[#C89B54]" />
                    Auto-saved locally
                  </span>
                </div>

                {/* Adenta Pickup vs Accra Delivery */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateActiveOrderDraft({
                        fulfillment: 'delivery',
                        deliveryZoneId:
                          activeOrderDraft.deliveryZoneId === 'pickup-adenta'
                            ? 'adenta-madina'
                            : activeOrderDraft.deliveryZoneId,
                      })
                    }
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                      activeOrderDraft.fulfillment === 'delivery'
                        ? 'border-[#A83B57] bg-[#F7E0E6]/60 text-[#A83B57]'
                        : 'border-[#C89B54]/30 bg-[#FAF5EE]/50 text-[#5C3D30]'
                    }`}
                  >
                    <Truck className="h-3.5 w-3.5" />
                    Accra Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateActiveOrderDraft({
                        fulfillment: 'pickup',
                        deliveryZoneId: 'pickup-adenta',
                      })
                    }
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                      activeOrderDraft.fulfillment === 'pickup'
                        ? 'border-[#A83B57] bg-[#F7E0E6]/60 text-[#A83B57]'
                        : 'border-[#C89B54]/30 bg-[#FAF5EE]/50 text-[#5C3D30]'
                    }`}
                  >
                    <Store className="h-3.5 w-3.5" />
                    Adenta Pickup (Free)
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={activeOrderDraft.customerName}
                    onChange={(e) =>
                      updateActiveOrderDraft({ customerName: e.target.value })
                    }
                    placeholder="Your Full Name"
                    className="rounded-xl border border-[#C89B54]/30 bg-[#FAF5EE]/60 px-3 py-2 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={activeOrderDraft.phone}
                    onChange={(e) =>
                      updateActiveOrderDraft({ phone: e.target.value })
                    }
                    placeholder="Phone / MoMo Number"
                    className="rounded-xl border border-[#C89B54]/30 bg-[#FAF5EE]/60 px-3 py-2 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="date"
                    value={activeOrderDraft.eventDate}
                    onChange={(e) =>
                      updateActiveOrderDraft({ eventDate: e.target.value })
                    }
                    aria-label="Requested delivery or pickup date"
                    className="rounded-xl border border-[#C89B54]/30 bg-[#FAF5EE]/60 px-3 py-2 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="time"
                    value={activeOrderDraft.preferredTime}
                    onChange={(e) =>
                      updateActiveOrderDraft({ preferredTime: e.target.value })
                    }
                    aria-label="Preferred time"
                    className="rounded-xl border border-[#C89B54]/30 bg-[#FAF5EE]/60 px-3 py-2 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                </div>

                {activeOrderDraft.fulfillment === 'delivery' && (
                  <div className="mt-2.5 space-y-2.5">
                    <select
                      value={activeOrderDraft.deliveryZoneId}
                      onChange={(e) =>
                        updateActiveOrderDraft({
                          deliveryZoneId: e.target.value as DeliveryZoneId,
                        })
                      }
                      aria-label="Delivery zone in Accra"
                      className="w-full rounded-xl border border-[#C89B54]/30 bg-[#FAF5EE]/60 px-3 py-2 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                    >
                      {DELIVERY_ZONES.filter(
                        (z) => z.id !== 'pickup-adenta'
                      ).map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.label} — {formatGhs(zone.feeGhs)} ({zone.etaLabel})
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      value={activeOrderDraft.deliveryAddress}
                      onChange={(e) =>
                        updateActiveOrderDraft({
                          deliveryAddress: e.target.value,
                        })
                      }
                      placeholder="GhanaPost GPS / Landmark / Street in Accra"
                      className="w-full rounded-xl border border-[#C89B54]/30 bg-[#FAF5EE]/60 px-3 py-2 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                {/* Promo / Event Notes */}
                <div className="relative mt-2.5">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#966B2B]" />
                  <input
                    type="text"
                    value={activeOrderDraft.promoOrEventNote}
                    onChange={(e) =>
                      updateActiveOrderDraft({
                        promoOrEventNote: e.target.value,
                      })
                    }
                    placeholder="Promo code or event tag (e.g. Referral / Nyra's 5th Birthday)"
                    className="w-full rounded-xl border border-[#C89B54]/30 bg-[#FAF5EE]/60 py-2 pl-8 pr-3 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                </div>

                <textarea
                  rows={2}
                  value={activeOrderDraft.notes}
                  onChange={(e) =>
                    updateActiveOrderDraft({ notes: e.target.value })
                  }
                  placeholder="Optional delivery instructions, gate code, or surprise notes..."
                  className="mt-2.5 w-full rounded-xl border border-[#C89B54]/30 bg-[#FAF5EE]/60 px-3 py-2 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                />

                {/* Optional Draft Naming + Save Snapshot */}
                <div className="mt-3 flex items-center gap-2 border-t border-[#C89B54]/20 pt-3">
                  <input
                    type="text"
                    value={draftLabelInput}
                    onChange={(e) => setDraftLabelInput(e.target.value)}
                    placeholder="Name this draft (optional)..."
                    className="flex-1 rounded-full border border-[#C89B54]/30 bg-[#FAF5EE]/70 px-3 py-1.5 text-xs text-[#2C1810] focus:border-[#A83B57] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveDraft}
                    disabled={bag.length === 0}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#C89B54]/45 bg-[#FAF5EE] px-3.5 py-1.5 text-xs font-semibold text-[#2C1810] transition-colors hover:bg-[#2C1810] hover:text-[#FAF5EE] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <BookmarkPlus className="h-3.5 w-3.5 text-[#C89B54]" />
                    <span>Save Draft</span>
                  </button>
                </div>
              </div>

              {/* Collapsible Live WhatsApp Receipt Preview */}
              {bag.length > 0 && (
                <div className="mt-4 rounded-2xl border border-[#C89B54]/28 bg-[#FFFDF9] p-3.5">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setShowReceiptPreview((prev) => !prev)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#4A2B1F] hover:text-[#A83B57]"
                    >
                      {showReceiptPreview ? (
                        <EyeOff className="h-3.5 w-3.5 text-[#A83B57]" />
                      ) : (
                        <Eye className="h-3.5 w-3.5 text-[#966B2B]" />
                      )}
                      <span>
                        {showReceiptPreview
                          ? 'Hide WhatsApp Receipt Preview'
                          : 'Preview Formatted WhatsApp Receipt'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#966B2B] hover:text-[#A83B57]"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-[#2E7D4F]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copied ? 'Copied' : 'Copy Text'}</span>
                    </button>
                  </div>

                  {showReceiptPreview && (
                    <pre className="mt-3 max-h-52 overflow-y-auto whitespace-pre-wrap rounded-xl bg-[#2C1810] p-3 font-mono text-[11px] leading-relaxed text-[#FAF5EE]">
                      {formattedOrderText}
                    </pre>
                  )}
                </div>
              )}
            </>
          ) : (
            /* Saved Order Drafts Tab */
            <div className="space-y-3">
              <p className="text-xs text-[#624336]">
                Save multiple order drafts in localStorage for upcoming
                birthdays, graduations, weddings, or office catering orders.
              </p>

              {savedOrderDrafts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#C89B54]/45 bg-[#FFFDF9] p-10 text-center text-xs text-[#6B4A3D]">
                  No saved order drafts yet. Build your bag and click{' '}
                  <strong>Save Draft</strong> to store a reusable snapshot.
                </div>
              ) : (
                savedOrderDrafts.map((draft) => {
                  const snapshotItems = draft.itemsSnapshot ?? [];
                  const draftSubtotal = calculateBagSubtotal(snapshotItems);
                  const draftZone = getDeliveryZone(
                    draft.fulfillment === 'pickup'
                      ? 'pickup-adenta'
                      : draft.deliveryZoneId
                  );
                  const draftTotal = draftSubtotal + draftZone.feeGhs;

                  return (
                    <Tilt3DCard
                      key={draft.id}
                      maxTilt={4}
                      scale={1.008}
                      className="rounded-2xl border border-[#C89B54]/30 bg-[#FFFDF9] p-4 shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-[#2C1810]">
                            {draft.draftName}
                          </p>
                          <p className="mt-0.5 text-xs text-[#725042]">
                            {snapshotItems.length} item
                            {snapshotItems.length === 1 ? '' : 's'} ·{' '}
                            <strong className="text-[#966B2B]">
                              {formatGhs(draftTotal)}
                            </strong>{' '}
                            · {formatShortDateTime(draft.updatedAt)}
                          </p>
                          {draft.promoOrEventNote && (
                            <p className="mt-1 text-[11px] font-medium text-[#A83B57]">
                              Event / Tag: {draft.promoOrEventNote}
                            </p>
                          )}
                          {draft.eventDate && (
                            <p className="mt-0.5 text-[11px] text-[#5C3D30]">
                              Scheduled for {draft.eventDate}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteSavedOrderDraft(draft.id)}
                          aria-label="Delete order draft"
                          className="cursor-pointer rounded-full p-1.5 text-[#725042] hover:bg-[#F7E0E6] hover:text-[#A83B57]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          loadSavedOrderDraft(draft.id);
                          setActiveTab('bag');
                        }}
                        className="mt-3 w-full cursor-pointer rounded-full bg-[#2C1810] py-2 text-xs font-semibold text-[#FAF5EE] hover:bg-[#43251A]"
                      >
                        Restore Draft to Active Bag
                      </button>
                    </Tilt3DCard>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Sticky Checkout Footer */}
        <div className="border-t border-[#C89B54]/25 bg-[#FFFDF9] px-6 py-4">
          <div className="space-y-1 text-xs text-[#624336]">
            <div className="flex justify-between">
              <span>Items Subtotal ({totalItemsCount})</span>
              <span className="font-semibold text-[#2C1810]">
                {formatGhs(subtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>
                {activeOrderDraft.fulfillment === 'pickup'
                  ? 'Adenta Kitchen Pickup'
                  : `Accra Delivery (${selectedZone.etaLabel})`}
              </span>
              <span className="font-semibold text-[#2C1810]">
                {deliveryFee === 0 ? 'FREE' : formatGhs(deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#C89B54]/20 pt-2 text-base font-bold text-[#2C1810]">
              <span>Estimated Total</span>
              <span className="text-[#A83B57]">{formatGhs(totalGhs)}</span>
            </div>
          </div>

          <a
            href={bag.length > 0 ? whatsappOrderHref : undefined}
            target="_blank"
            rel="noreferrer"
            aria-disabled={bag.length === 0}
            onClick={(e) => {
              if (bag.length === 0) {
                e.preventDefault();
                showToast('Add at least one item to your bag first');
              }
            }}
            className={`gold-shimmer-line relative mt-3.5 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full py-3.5 text-sm font-semibold text-white shadow-patisserie transition-all ${
              bag.length > 0
                ? 'bg-[#A83B57] hover:-translate-y-0.5 hover:bg-[#C65370]'
                : 'cursor-not-allowed bg-[#A83B57]/45'
            }`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              Complete Order on WhatsApp · +233 24 652 1157
            </span>
          </a>
        </div>
      </aside>
    </div>
  );
}
