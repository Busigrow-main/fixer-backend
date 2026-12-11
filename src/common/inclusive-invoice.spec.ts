import { GstService } from '../gst/gst.service';
import {
  allocateGrossDiscount,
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
