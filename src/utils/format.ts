import type {
  BagItem,
  CustomRequestDraft,
  DeliveryZone,
  DeliveryZoneId,
  OrderDraft,
} from '../types/store';

export const WHATSAPP_BASE_URL = 'https://wa.me/233246521157';

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'pickup-adenta',
    label: 'Pickup at Jovisha Kitchen (Adenta, Accra)',
    feeGhs: 0,
    etaLabel: 'Ready at scheduled slot',
  },
  {
    id: 'adenta-madina',
    label: 'Adenta, Madina, Frafraha & Oyarifa',
    feeGhs: 45,
    etaLabel: '30 – 50 mins dispatch',
  },
  {
    id: 'east-legon-ashaley',
    label: 'East Legon, Ashaley Botwe & Adjiringanor',
    feeGhs: 65,
    etaLabel: '45 – 65 mins dispatch',
  },
  {
    id: 'airport-cantonments-osu',
    label: 'Airport Residential, Cantonments, Osu & Labone',
    feeGhs: 90,
    etaLabel: '60 – 85 mins dispatch',
  },
  {
    id: 'tema-spintex',
    label: 'Spintex, Lashibi & Tema Communities',
    feeGhs: 95,
    etaLabel: '60 – 90 mins dispatch',
  },
  {
    id: 'greater-accra-other',
    label: 'Other Greater Accra Areas (Confirmed on WhatsApp)',
    feeGhs: 110,
    etaLabel: 'Coordinated refrigerated dispatch',
  },
];

export function formatGhs(amount: number): string {
  return `GH₵ ${amount.toLocaleString('en-GH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatGhsCompact(amount: number): string {
  return `GH₵ ${amount.toLocaleString('en-GH', {
    maximumFractionDigits: 0,
  })}`;
}

export function getDeliveryZone(zoneId: DeliveryZoneId): DeliveryZone {
  return (
    DELIVERY_ZONES.find((zone) => zone.id === zoneId) ?? DELIVERY_ZONES[0]
  );
}

export function calculateBagSubtotal(items: BagItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPriceGhs * item.quantity, 0);
}

export function buildWhatsAppOrderMessage(
  items: BagItem[],
  draft: OrderDraft
): string {
  const zone = getDeliveryZone(
    draft.fulfillment === 'pickup' ? 'pickup-adenta' : draft.deliveryZoneId
  );
  const subtotal = calculateBagSubtotal(items);
  const deliveryFee = items.length > 0 ? zone.feeGhs : 0;
  const total = subtotal + deliveryFee;

  const lines: string[] = [
    '*JOVISHA CATERING SERVICES — ORDER RECEIPT*',
    '_Adenta, Accra · WhatsApp Order Line: +233 24 652 1157_',
    '----------------------------------------',
    `Customer: ${draft.customerName.trim() || 'To be confirmed'}`,
    `Phone: ${draft.phone.trim() || 'To be confirmed'}`,
    `Fulfillment: ${
      draft.fulfillment === 'pickup'
        ? 'Adenta Kitchen Pickup (FREE)'
        : 'Accra Delivery'
    }`,
    `Zone: ${zone.label}`,
  ];

  if (draft.fulfillment === 'delivery' && draft.deliveryAddress.trim()) {
    lines.push(`Delivery Address / GPS: ${draft.deliveryAddress.trim()}`);
  }
  if (draft.eventDate) {
    lines.push(
      `Event / Pickup Date: ${draft.eventDate}${
        draft.preferredTime ? ` at ${draft.preferredTime}` : ''
      }`
    );
  }
  if (draft.promoOrEventNote?.trim()) {
    lines.push(`Promo / Event Tag: ${draft.promoOrEventNote.trim()}`);
  }

  lines.push('', '*ORDER ITEMS:*');
  items.forEach((item, index) => {
    const lineTotal = item.unitPriceGhs * item.quantity;
    lines.push(
      `${index + 1}. *${item.productName}*`,
      `   Option: ${item.variantLabel} × ${item.quantity} — ${formatGhs(lineTotal)}`
    );
    if (item.customSpecs && item.customSpecs.length > 0) {
      item.customSpecs.forEach((spec) => {
        lines.push(`   • ${spec}`);
      });
    }
    if (item.customNote.trim()) {
      lines.push(`   Inscription / Note: "${item.customNote.trim()}"`);
    }
  });

  lines.push(
    '',
    '----------------------------------------',
    `Items Subtotal: ${formatGhs(subtotal)}`,
    `Pickup / Delivery Fee: ${
      deliveryFee === 0 ? 'FREE (Adenta Pickup)' : formatGhs(deliveryFee)
    }`,
    `*ESTIMATED TOTAL: ${formatGhs(total)}*`,
    '----------------------------------------'
  );

  if (draft.notes.trim()) {
    lines.push(`Additional Instructions: ${draft.notes.trim()}`, '');
  }

  lines.push(
    'Please confirm slot availability and MoMo/payment details. Thank you!'
  );

  return lines.join('\n');
}

export interface CustomQuoteBreakdownSummary {
  cakeLabel: string;
  cakeBaseGhs: number;
  finishLabel: string;
  finishSurchargeGhs: number;
  traySummaryLines: string[];
  itemsSubtotalGhs: number;
  deliveryFeeGhs: number;
  grandTotalGhs: number;
}

export function buildWhatsAppCustomRequestMessage(
  request: CustomRequestDraft,
  breakdown: CustomQuoteBreakdownSummary,
  referenceName?: string
): string {
  const zone = getDeliveryZone(
    request.fulfillment === 'pickup' ? 'pickup-adenta' : request.deliveryZoneId
  );

  const lines: string[] = [
    '*JOVISHA CATERING SERVICES — BESPOKE QUOTE REQUEST*',
    '_Adenta, Accra · WhatsApp Line: +233 24 652 1157_',
    '----------------------------------------',
    `Client: ${request.customerName.trim() || 'To be confirmed'}`,
    `Phone: ${request.phone.trim() || 'To be confirmed'}`,
    `Occasion: ${request.eventType}`,
    `Event Date: ${request.eventDate || 'Flexible / To be confirmed'}`,
    `Estimated Guests: ${request.guestCount} guests`,
    `Fulfillment: ${
      request.fulfillment === 'pickup' ? 'Adenta Pickup (FREE)' : zone.label
    }`,
  ];

  if (request.fulfillment === 'delivery' && request.deliveryAddress.trim()) {
    lines.push(`Delivery Location: ${request.deliveryAddress.trim()}`);
  }

  lines.push('', '*BESPOKE SPECIFICATIONS:*');
  if (breakdown.cakeBaseGhs > 0) {
    lines.push(
      `• Cake Structure: ${breakdown.cakeLabel} (${formatGhs(breakdown.cakeBaseGhs)})`,
      `• Finish & Styling: ${breakdown.finishLabel}${
        breakdown.finishSurchargeGhs > 0
          ? ` (+${formatGhs(breakdown.finishSurchargeGhs)})`
          : ' (Included)'
      }`,
      `• Flavors: ${
        request.flavorProfiles.length > 0
          ? request.flavorProfiles.join(', ')
          : 'Chef recommendation'
      }`,
      `• Theme Colors: ${request.colorTheme || 'Warm Ivory & Champagne Gold'}`
    );
  }

  if (request.celebrantOrDetails.trim()) {
    lines.push(`• Celebrant / Event Details: ${request.celebrantOrDetails.trim()}`);
  }
  if (request.inscriptionText.trim()) {
    lines.push(`• Topper / Inscription: "${request.inscriptionText.trim()}"`);
  }
  if (referenceName) {
    lines.push(`• Inspired By Catalog Item: ${referenceName}`);
  }

  if (breakdown.traySummaryLines.length > 0) {
    lines.push('', '*CATERING TRAYS & DESSERTS:*');
    breakdown.traySummaryLines.forEach((line) => lines.push(`• ${line}`));
  }

  lines.push(
    '',
    '----------------------------------------',
    `Bespoke Items Subtotal: ${formatGhs(breakdown.itemsSubtotalGhs)}`,
    `Pickup / Delivery Fee: ${
      breakdown.deliveryFeeGhs === 0
        ? 'FREE (Adenta Pickup)'
        : formatGhs(breakdown.deliveryFeeGhs)
    }`,
    `*ESTIMATED QUOTE TOTAL: ${formatGhs(breakdown.grandTotalGhs)}*`,
    '----------------------------------------'
  );

  if (request.notes.trim()) {
    lines.push(`Extra Design / Dietary Notes: ${request.notes.trim()}`, '');
  }

  lines.push(
    'Kindly confirm availability and quote from Jovisha Kitchen (Adenta, Accra).'
  );

  return lines.join('\n');
}

export function createWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function formatShortDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return 'Just now';
  }
  return date.toLocaleString('en-GH', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
