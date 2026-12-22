import { extractInclusiveTax } from '../gst/gst.engine';
import { FIXXER_SERVICE_GST_PERCENT } from '../gst/gst.types';
import {
  INVENTORY_PART_COMMISSION_RATE,
  SELF_PART_PLATFORM_FEE,
} from './constants';

export type SettlementPart = {
  isThirdParty?: boolean;
  sourcedBy?: string;
  cost?: number;
  quantity?: number;
  platformFeeAmount?: number;
  warrantyCovered?: boolean;
};

/** Technician's share from a rate card, as fractions. */
export type PayRates = { labour: number; parts: number };

export type TechnicianSettlement = {
  customerTotal: number;
  /** Labour paid to the technician, before GST. */
  labour: number;
  /** GST inside the service/additional charges; owed to the government, not paid out. */
  labourGst: number;
  additionalTotal: number;
  inventoryPartsTotal: number;
  inventoryCommission: number;
  inventoryCommissionRate: number;
  inventoryToFixxer: number;
  selfPartsTotal: number;
  selfPartCount: number;
  selfPartFee: number;
  technicianNet: number;
  fixxerNet: number;
};

export function isSelfSourcedPart(usage: SettlementPart): boolean {
  return usage.isThirdParty === true || usage.sourcedBy === 'SELF';
}

export function roundMoney(amount?: number | null): number {
  return Math.round((Number(amount) || 0) * 100) / 100;
}

export function partLineAmount(usage: SettlementPart): number {
  const qty =
    usage.quantity != null && Number.isFinite(Number(usage.quantity))
      ? Number(usage.quantity)
      : 1;
  return (Number(usage.cost) || 0) * qty;
}

export function collectPartsFromVisits(
  visits: Array<{ partsUsed?: SettlementPart[] | null }> | null | undefined,
): SettlementPart[] {
  if (!visits?.length) return [];
  return visits.flatMap((v) => v.partsUsed || []);
}

/**
 * Technician / Fixxer split of a collected job payment.
 *
 * - Service (+ additional) charges: 100% technician, before GST (GST is remitted)
 * - Fixxer inventory parts: 10% technician commission, 90% Fixxer
 * - Self-sourced parts: 100% technician (they supplied them), minus ₹100/line to Fixxer
 *
 * `rates` replaces the 100% and 10% when an approved rate card applies.
 */
export function computeTechnicianSettlement(opts: {
  serviceTotal?: number;
  additionalCharges?: Array<{ amount?: number; taxPercent?: number }> | null;
  parts?: SettlementPart[] | null;
  /** GST rate inside the service price; defaults to the Fixxer service rate. */
  serviceTaxPercent?: number | null;
  rates?: PayRates;
}): TechnicianSettlement {
  const partsRate = opts.rates?.parts ?? INVENTORY_PART_COMMISSION_RATE;
  const serviceRate =
    Number.isFinite(Number(opts.serviceTaxPercent)) &&
    opts.serviceTaxPercent != null
      ? Number(opts.serviceTaxPercent)
      : FIXXER_SERVICE_GST_PERCENT;
  const labour = roundMoney(opts.serviceTotal);
  const additionalTotal = roundMoney(
    (opts.additionalCharges || []).reduce(
      (sum, c) => sum + (Number(c.amount) || 0),
      0,
    ),
  );
  // Service and additional prices include GST; the technician is paid the taxable value.
  let labourGst = extractInclusiveTax(labour, serviceRate).taxAmount;
  for (const c of opts.additionalCharges || []) {
    const rate =
      c.taxPercent != null && Number.isFinite(Number(c.taxPercent))
        ? Number(c.taxPercent)
        : serviceRate;
    labourGst += extractInclusiveTax(Number(c.amount) || 0, rate).taxAmount;
  }
  labourGst = roundMoney(labourGst);

  let inventoryPartsTotal = 0;
  let selfPartsTotal = 0;
  let selfPartCount = 0;
  let selfPartFee = 0;

  for (const part of opts.parts || []) {
    if (part.warrantyCovered) continue;
    const amount = partLineAmount(part);
    if (isSelfSourcedPart(part)) {
      selfPartsTotal += amount;
      selfPartCount += 1;
      selfPartFee += Number(part.platformFeeAmount) || SELF_PART_PLATFORM_FEE;
    } else {
      inventoryPartsTotal += amount;
    }
  }

  inventoryPartsTotal = roundMoney(inventoryPartsTotal);
  selfPartsTotal = roundMoney(selfPartsTotal);
  selfPartFee = roundMoney(selfPartFee);

  const inventoryCommission = roundMoney(inventoryPartsTotal * partsRate);
  const inventoryToFixxer = roundMoney(
    inventoryPartsTotal - inventoryCommission,
  );
  const labourBeforeGst = roundMoney(labour + additionalTotal - labourGst);
  const technicianLabour = roundMoney(
    labourBeforeGst * (opts.rates?.labour ?? 1),
  );
  const technicianNet = roundMoney(
    technicianLabour + inventoryCommission + selfPartsTotal - selfPartFee,
  );
  const fixxerNet = roundMoney(
    inventoryToFixxer + selfPartFee + labourBeforeGst - technicianLabour,
  );
  const customerTotal = roundMoney(
    labour + additionalTotal + inventoryPartsTotal + selfPartsTotal,
  );

  return {
    customerTotal,
    labour: technicianLabour,
    labourGst,
    additionalTotal,
    inventoryPartsTotal,
    inventoryCommission,
    inventoryCommissionRate: partsRate,
    inventoryToFixxer,
    selfPartsTotal,
    selfPartCount,
    selfPartFee,
    technicianNet,
    fixxerNet,
  };
}

export type TechnicianPayoutLine = {
  amount: number;
  type: 'LABOUR' | 'PARTS' | 'SELF_PART_FEE';
  /** Which part of the split this is; with bookingId + type it forms Earning.sourceKey. */
  line: 'svc' | 'inv' | 'self' | 'fees';
  description: string;
};

/** Ledger lines that make up the technician's net for a job. */
export function buildTechnicianPayoutLines(
  settlement: TechnicianSettlement,
  bookingId: string,
  opts: { includeFees?: boolean } = {},
): TechnicianPayoutLine[] {
  const lines: TechnicianPayoutLine[] = [];
  if (settlement.labour > 0) {
    lines.push({
      amount: settlement.labour,
      type: 'LABOUR',
      line: 'svc',
      description: `Service charges for ${bookingId}`,
    });
  }
  if (settlement.inventoryCommission > 0) {
    lines.push({
      amount: settlement.inventoryCommission,
      type: 'PARTS',
      line: 'inv',
      description: `${roundMoney(settlement.inventoryCommissionRate * 100)}% inventory parts commission for ${bookingId}`,
    });
  }
  if (settlement.selfPartsTotal > 0) {
    lines.push({
      amount: settlement.selfPartsTotal,
      type: 'PARTS',
      line: 'self',
      description: `Self-sourced parts for ${bookingId}`,
    });
  }
  if (opts.includeFees && settlement.selfPartFee > 0) {
    lines.push({
      amount: -Math.abs(settlement.selfPartFee),
      type: 'SELF_PART_FEE',
      line: 'fees',
      description: `Outside-parts fee (₹100 × ${settlement.selfPartCount}) for ${bookingId}`,
    });
  }
  return lines;
}

export function earningDisplayLabel(earning: {
  type?: string;
  description?: string;
}): string {
  const type = earning.type || '';
  const desc = (earning.description || '').toLowerCase();
  if (type === 'LABOUR') return 'Service charges';
  if (type === 'SELF_PART_FEE') return 'Outside-parts fee';
  if (type === 'PARTS') {
    if (desc.includes('commission')) {
      const percent = desc.match(/^[\d.]+%/)?.[0] ?? '10%';
      return `Inventory commission (${percent})`;
    }
    if (desc.includes('self')) return 'Self-sourced parts';
    return 'Parts';
  }
  if (type === 'BONUS') return 'Bonus';
  if (type === 'SALARY') return 'Monthly or hourly pay';
  if (type === 'ADJUSTMENT') return 'Pay adjustment';
  if (type === 'JOINING_FEE_REFUND') return 'Joining fee refund';
  return type.replace(/_/g, ' ');
}
