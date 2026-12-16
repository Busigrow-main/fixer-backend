import { GstService } from '../gst/gst.service';
import {
  allocateGrossDiscount,
  findStateInAddressText,
  inclusiveInvoiceBreakdown,
  resolveInvoiceSupplyType,
} from './inclusive-invoice';

describe('inclusive invoice caller calculations', () => {
  const gstService = new GstService();

  it('resolves intra/inter supply from configured supplier and customer states', () => {
    expect(resolveInvoiceSupplyType(' Bihar ')).toBe('INTRA');
    expect(resolveInvoiceSupplyType('Maharashtra')).toBe('INTER');
    expect(resolveInvoiceSupplyType(undefined)).toBeUndefined();
  });

  it('finds the customer state named in a free-text address', () => {
    expect(findStateInAddressText('Flat 4, MG Road, Bengaluru, Karnataka 560001')).toBe('Karnataka');
    expect(findStateInAddressText('MLA Colony, Raja Bazar, Patna, Bihar 800014')).toBe('Bihar');
    expect(findStateInAddressText('Somewhere, Uttar Pradesh 226001')).toBe('Uttar Pradesh');
    expect(findStateInAddressText('No state mentioned 110001')).toBeUndefined();
    expect(findStateInAddressText(undefined)).toBeUndefined();
    // Word-boundary guard: "Goa" inside another word must not match.
    expect(findStateInAddressText('Goan Residency, 110001')).toBeUndefined();
  });

  it('keeps a ₹249 repair service at ₹249 and extracts intra-state GST', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      {
        description: 'Repair service',
        quantity: 1,
        unitPrice: 249,
        taxPercent: 18,
        classificationCode: '998715',
        classificationType: 'SAC',
      },
    ], 'INTRA');

    expect(invoice.totalAmount).toBe(249);
    expect(invoice.taxableValue).toBe(211.02);
    expect(invoice.cgstAmount).toBe(18.99);
    expect(invoice.sgstAmount).toBe(18.99);
    expect(invoice.igstAmount).toBe(0);
  });

  it('mandatory acceptance: keeps a ₹845 spare part at ₹845 (never ₹996.10)', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      {
        description: 'Spare part',
        quantity: 1,
        unitPrice: 845,
        taxPercent: 18,
        classificationCode: '8415',
        classificationType: 'HSN',
      },
    ], 'INTRA');

    expect(invoice.totalAmount).toBe(845);
    expect(invoice.lineItems[0].amount).toBe(845);
    expect(invoice.lineItems[0].unitPrice).toBe(845);
    expect(invoice.taxableValue).toBe(716.1);
    expect(invoice.taxAmount).toBe(128.9);
    expect(invoice.cgstAmount).toBe(64.45);
    expect(invoice.sgstAmount).toBe(64.45);
    expect(invoice.igstAmount).toBe(0);
  });

  it('keeps ₹845 × quantity 2 at ₹1,690 with extracted GST', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      {
        description: 'Spare part',
        quantity: 2,
        unitPrice: 845,
        taxPercent: 18,
        classificationCode: '8415',
        classificationType: 'HSN',
      },
    ], 'INTRA');

    expect(invoice.totalAmount).toBe(1690);
    expect(invoice.lineItems[0].amount).toBe(1690);
    expect(invoice.taxableValue).toBe(1432.2);
    expect(invoice.taxAmount).toBe(257.8);
    expect(invoice.cgstAmount).toBe(128.9);
    expect(invoice.sgstAmount).toBe(128.9);
  });

  it('keeps repair ₹249 + spare part ₹845 at ₹1,094 extracting GST from both', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      { description: 'Repair service', quantity: 1, unitPrice: 249, taxPercent: 18, classificationCode: '998715', classificationType: 'SAC' },
      { description: 'Spare part', quantity: 1, unitPrice: 845, taxPercent: 18, classificationCode: '8415', classificationType: 'HSN' },
    ], 'INTRA');

    expect(invoice.totalAmount).toBe(1094);
    expect(invoice.taxableValue).toBe(927.12);
    expect(invoice.taxAmount).toBe(166.88);
    expect(invoice.cgstAmount).toBe(83.44);
    expect(invoice.sgstAmount).toBe(83.44);
  });

  it('publishes Fixxer services as GST-inclusive in the rates contract', () => {
    const rates = gstService.listStandardRates();
    expect(rates.priceModeDefault).toBe('INCLUSIVE');
    expect(rates.fixxerServices.priceMode).toBe('INCLUSIVE');
    expect(rates.fixxerServices.basis).not.toMatch(/add GST on top/i);
  });

  it('keeps a ₹100 item at ₹100 with the engine rounding split', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      {
        description: 'Part',
        quantity: 1,
        unitPrice: 100,
        taxPercent: 18,
        classificationCode: '8415',
        classificationType: 'HSN',
      },
    ], 'INTRA');

    expect(invoice.totalAmount).toBe(100);
    expect(invoice.taxableValue).toBe(84.75);
    expect(invoice.cgstAmount).toBe(7.63);
    expect(invoice.sgstAmount).toBe(7.62);
  });

  it('preserves the ₹349 gross total and sums per-line rounded tax', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      { description: 'Service', quantity: 1, unitPrice: 249, taxPercent: 18, classificationCode: '998715' },
      { description: 'Part', quantity: 1, unitPrice: 100, taxPercent: 18, classificationCode: '8415' },
    ], 'INTRA');

    expect(invoice.totalAmount).toBe(349);
    expect(invoice.taxableValue).toBe(295.77);
    expect(invoice.cgstAmount).toBe(26.62);
    expect(invoice.sgstAmount).toBe(26.61);
    expect(invoice.taxableValue + invoice.taxAmount).toBe(invoice.totalAmount);
  });

  it('uses IGST for inter-state supply without changing the gross amount', () => {
    const invoice = inclusiveInvoiceBreakdown(
      gstService,
      [{ description: 'Part', quantity: 1, unitPrice: 100, taxPercent: 18, classificationCode: '8415' }],
      'INTER',
    );

    expect(invoice.totalAmount).toBe(100);
    expect(invoice.taxableValue).toBe(84.75);
    expect(invoice.igstAmount).toBe(15.25);
    expect(invoice.cgstAmount).toBe(0);
    expect(invoice.sgstAmount).toBe(0);
  });

  it('rounds fractional quantities from the gross extension', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      { description: 'Part', quantity: 1.5, unitPrice: 100, taxPercent: 18, classificationCode: '8415' },
    ]);

    expect(invoice.totalAmount).toBe(150);
    expect(invoice.lineItems[0].quantity).toBe(1.5);
    expect(invoice.taxableValue).toBe(127.12);
    expect(invoice.taxAmount).toBe(22.88);
  });

  it('extracts GST but does not invent components without place-of-supply data', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      { description: 'Part', quantity: 1, unitPrice: 100, taxPercent: 18, classificationCode: '8415' },
    ]);

    expect(invoice.totalAmount).toBe(100);
    expect(invoice.taxableValue).toBe(84.75);
    expect(invoice.taxAmount).toBe(15.25);
    expect(invoice.cgstAmount).toBeUndefined();
    expect(invoice.sgstAmount).toBeUndefined();
    expect(invoice.igstAmount).toBeUndefined();
    expect(invoice.supplyType).toBeUndefined();
    expect(invoice.taxConfigurationComplete).toBe(false);
    expect(invoice.taxConfigurationIssues).toContain(
      'Part: place-of-supply type requires configuration',
    );
  });

  it('preserves gross amount and flags missing tax configuration without guessing', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      { description: 'Unconfigured part', quantity: 1, unitPrice: 100 },
    ]);

    expect(invoice.totalAmount).toBe(100);
    expect(invoice.taxableValue).toBe(0);
    expect(invoice.taxAmount).toBe(0);
    expect(invoice.taxConfigurationComplete).toBe(false);
    expect(invoice.taxConfigurationIssues).toContain(
      'Unconfigured part: GST rate requires configuration',
    );
  });

  it('allocates gross discounts proportionally and keeps the cent total exact', () => {
    const shares = allocateGrossDiscount(10, [249, 100, 0]);

    expect(shares).toEqual([7.13, 2.87, 0]);
    expect(shares.reduce((sum, share) => sum + share, 0)).toBe(10);
  });
});
