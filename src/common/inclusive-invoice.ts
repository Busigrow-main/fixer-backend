import { applyExclusiveTax, extractInclusiveTax } from '../gst/gst.engine';

export type InvoiceSupplyType = 'INTRA' | 'INTER';
export type InvoiceClassificationType = 'HSN' | 'SAC';

export const FIXXER_SUPPLIER_STATE = 'Bihar';

export function resolveInvoiceSupplyType(
  customerState?: string | null,
  supplierState = FIXXER_SUPPLIER_STATE,
): InvoiceSupplyType | undefined {
  const customer = String(customerState || '')
    .trim()
    .toLocaleLowerCase('en-IN');
  const supplier = String(supplierState || '')
    .trim()
    .toLocaleLowerCase('en-IN');
  if (!customer || !supplier) return undefined;
  return customer === supplier ? 'INTRA' : 'INTER';
}

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Jammu and Kashmir',
  'Ladakh',
  'Delhi',
  'Puducherry',
  'Chandigarh',
  'Andaman and Nicobar Islands',
  'Lakshadweep',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Daman and Diu',
];

/**
 * Extract the customer state named in a free-text address on record.
 * Used only as a fallback when no verified pincode record exists, so a
 * stale stored placeOfSupply cannot override the address actually on the
 * booking. Longest names first so e.g. "Uttar Pradesh" wins over shorter
 * overlaps.
 */
export function findStateInAddressText(
  text?: string | null,
): string | undefined {
  const haystack = String(text || '').toLocaleLowerCase('en-IN');
  if (!haystack) return undefined;
  const sorted = [...INDIAN_STATES].sort((a, b) => b.length - a.length);
  for (const state of sorted) {
    const needle = state.toLocaleLowerCase('en-IN');
    const idx = haystack.indexOf(needle);
    if (idx >= 0) {
      const before = idx === 0 ? ' ' : haystack[idx - 1];
      const afterIdx = idx + needle.length;
      const after = afterIdx >= haystack.length ? ' ' : haystack[afterIdx];
      if (!/[a-z]/.test(before) && !/[a-z]/.test(after)) return state;
    }
  }
  return undefined;
}

export type InclusiveInvoiceLineInput = {
  description: string;
  quantity: number;
  unitPrice: number;
  taxPercent?: number | null;
  classificationCode?: string | null;
  classificationType?: InvoiceClassificationType;
  discountAmount?: number;
  discountEligible?: boolean;
  supplyType?: InvoiceSupplyType;
  taxConfigRequired?: boolean;
  warrantyCovered?: boolean;
  /** INCLUSIVE (default): GST is inside the price. EXCLUSIVE: GST is added on top. */
  priceMode?: 'INCLUSIVE' | 'EXCLUSIVE';
};

type GstCaller = {
  breakdown(input: {
    lineItems: {
      description: string;
      quantity: number;
      unitPrice: number;
      hsn?: string;
    }[];
    taxPercent: number;
    priceMode: 'INCLUSIVE' | 'EXCLUSIVE';
    supplyType: InvoiceSupplyType;
  }): any;
};

const money = (value: number) =>
  Math.round((value + Number.EPSILON) * 100) / 100;

export function allocateGrossDiscount(
  amount: number,
  lineAmounts: number[],
): number[] {
  const grossTotal = money(
    lineAmounts.reduce(
      (sum, value) => sum + Math.max(0, Number(value) || 0),
      0,
    ),
  );
  const discount = money(
    Math.min(grossTotal, Math.max(0, Number(amount) || 0)),
  );
  if (!discount || !grossTotal) return lineAmounts.map(() => 0);
  const cents = lineAmounts.map((value) =>
    Math.max(0, Math.round(Math.max(0, Number(value) || 0) * 100)),
  );
  const totalCents = cents.reduce((sum, value) => sum + value, 0);
  const discountCents = Math.min(totalCents, Math.round(discount * 100));
  let lastEligible = -1;
  cents.forEach((value, index) => {
    if (value > 0) lastEligible = index;
  });
  let remainingCents = discountCents;
  return cents.map((lineCents, index) => {
    if (lineCents === 0) return 0;
    const share =
      index === lastEligible
        ? remainingCents
        : Math.min(
            lineCents,
            remainingCents,
            Math.round((discountCents * lineCents) / totalCents),
          );
    remainingCents -= share;
    return share / 100;
  });
}

/** Caller-side line calculations; the shared GST engine remains unchanged. */
export function inclusiveInvoiceBreakdown(
  gstService: GstCaller,
  inputs: InclusiveInvoiceLineInput[],
  supplyType?: InvoiceSupplyType,
) {
  const lineItems = inputs.map((input) => {
    const quantity = Math.max(0, Number(input.quantity) || 0);
    const unitPrice = Math.max(0, Number(input.unitPrice) || 0);
    const grossBeforeDiscount = money(quantity * unitPrice);
    const discountAmount = money(
      Math.min(
        grossBeforeDiscount,
        Math.max(0, Number(input.discountAmount) || 0),
      ),
    );
    const amount = money(grossBeforeDiscount - discountAmount);
    const lineSupplyType = input.supplyType || supplyType;
    const priceMode =
      input.priceMode === 'EXCLUSIVE' ? 'EXCLUSIVE' : 'INCLUSIVE';
    const rate = input.taxPercent;
    const rateConfigured =
      rate != null && Number.isFinite(Number(rate)) && Number(rate) >= 0;
    const classificationCode =
      String(input.classificationCode || '').trim() || undefined;
    const classificationConfigured = !!classificationCode;
    const taxConfigRequired = input.taxConfigRequired ?? amount > 0;
    // Monetary completeness (rate + supply type) is tracked separately from
    // HSN/SAC classification completeness (hsnConfigured below): a missing
    // HSN must never block taxable/GST extraction when a rate is configured.
    const configurationComplete =
      !taxConfigRequired ||
      (rateConfigured && (Number(rate) === 0 || lineSupplyType != null));

    if (amount === 0 || !rateConfigured) {
      return {
        description: input.description,
        quantity,
        unitPrice,
        amount,
        grossAmount: amount,
        grossAmountBeforeDiscount: grossBeforeDiscount,
        discountAmount,
        discountEligible: input.discountEligible,
        taxableAmount: amount === 0 ? 0 : undefined,
        taxAmount: amount === 0 ? 0 : undefined,
        cgstAmount: amount === 0 ? 0 : undefined,
        sgstAmount: amount === 0 ? 0 : undefined,
        igstAmount: amount === 0 ? 0 : undefined,
        taxPercent: rateConfigured ? Number(rate) : undefined,
        hsn: classificationCode,
        classificationCode,
        classificationType: input.classificationType,
        supplyType: lineSupplyType,
        priceMode,
        taxConfigurationComplete: configurationComplete,
        hsnConfigured: classificationConfigured,
        warrantyCovered: !!input.warrantyCovered,
      };
    }

    // Pass a single gross line to the engine so fractional quantities are not
    // clamped by its invoice quantity minimum; preserve the real quantity below.
    const calculated = lineSupplyType
      ? gstService.breakdown({
          lineItems: [
            {
              description: input.description,
              quantity: 1,
              unitPrice: amount,
              hsn: classificationCode,
            },
          ],
          taxPercent: Number(rate),
          priceMode,
          supplyType: lineSupplyType,
        }).lineItems[0]
      : priceMode === 'EXCLUSIVE'
        ? applyExclusiveTax(amount, Number(rate))
        : extractInclusiveTax(amount, Number(rate));
    // What the customer pays for this line: the price itself, or price + GST on top.
    const customerAmount =
      priceMode === 'EXCLUSIVE'
        ? money(Number(calculated.taxableAmount) + Number(calculated.taxAmount))
        : amount;
    return {
      ...calculated,
      description: input.description,
      quantity,
      unitPrice,
      amount: customerAmount,
      grossAmount: customerAmount,
      grossAmountBeforeDiscount: grossBeforeDiscount,
      discountAmount,
      discountEligible: input.discountEligible,
      taxPercent: Number(rate),
      hsn: classificationCode,
      classificationCode,
      classificationType: input.classificationType,
      supplyType: lineSupplyType,
      priceMode,
      taxConfigurationComplete: configurationComplete,
      hsnConfigured: classificationConfigured,
      warrantyCovered: !!input.warrantyCovered,
    };
  });

  const configuredLines = lineItems.filter(
    (line) => line.taxableAmount != null,
  );
  const taxableValue = money(
    configuredLines.reduce(
      (sum, line) => sum + Number(line.taxableAmount || 0),
      0,
    ),
  );
  const taxAmount = money(
    configuredLines.reduce((sum, line) => sum + Number(line.taxAmount || 0), 0),
  );
  const totalAmount = money(
    lineItems.reduce((sum, line) => sum + line.amount, 0),
  );
  const cgstLines = lineItems.filter((line) => line.cgstAmount != null);
  const sgstLines = lineItems.filter((line) => line.sgstAmount != null);
  const igstLines = lineItems.filter((line) => line.igstAmount != null);
  const cgstAmount = cgstLines.length
    ? money(
        cgstLines.reduce((sum, line) => sum + Number(line.cgstAmount || 0), 0),
      )
    : undefined;
  const sgstAmount = sgstLines.length
    ? money(
        sgstLines.reduce((sum, line) => sum + Number(line.sgstAmount || 0), 0),
      )
    : undefined;
  const igstAmount = igstLines.length
    ? money(
        igstLines.reduce((sum, line) => sum + Number(line.igstAmount || 0), 0),
      )
    : undefined;
  const rates = [
    ...new Set(
      lineItems
        .map((line) => line.taxPercent)
        .filter((rate): rate is number => rate != null),
    ),
  ];
  const supplies = [
    ...new Set(lineItems.map((line) => line.supplyType).filter(Boolean)),
  ];
  const modes = [...new Set(lineItems.map((line) => line.priceMode))];

  return {
    lineItems,
    subtotal: taxableValue,
    taxableValue,
    taxAmount,
    cgstAmount,
    sgstAmount,
    igstAmount,
    totalAmount,
    // Mixed (GST-inclusive service + spare parts with GST on top) has no single mode.
    priceMode: modes.length === 1 ? modes[0] : undefined,
    taxPercent: rates.length === 1 ? rates[0] : undefined,
    supplyType: supplies.length === 1 ? supplies[0] : undefined,
    taxConfigurationComplete: lineItems.every(
      (line) => line.taxConfigurationComplete,
    ),
    taxConfigurationIssues: lineItems.flatMap((line) =>
      line.taxConfigurationComplete
        ? []
        : [
            `${line.description}: ${line.taxPercent == null ? 'GST rate' : 'place-of-supply type'} requires configuration`,
          ],
    ),
    classificationIssues: lineItems.flatMap((line) =>
      line.grossAmount > 0 && !line.classificationCode
        ? [`${line.description}: HSN/SAC classification requires configuration`]
        : [],
    ),
  };
}
