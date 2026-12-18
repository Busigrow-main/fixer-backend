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
    expect(
      findStateInAddressText('Flat 4, MG Road, Bengaluru, Karnataka 560001'),
    ).toBe('Karnataka');
    expect(
      findStateInAddressText('MLA Colony, Raja Bazar, Patna, Bihar 800014'),
    ).toBe('Bihar');
    expect(findStateInAddressText('Somewhere, Uttar Pradesh 226001')).toBe(
      'Uttar Pradesh',
    );
    expect(findStateInAddressText('No state mentioned 110001')).toBeUndefined();
    expect(findStateInAddressText(undefined)).toBeUndefined();
    // Word-boundary guard: "Goa" inside another word must not match.
    expect(findStateInAddressText('Goan Residency, 110001')).toBeUndefined();
  });

  it('keeps a ₹249 repair service at ₹249 and extracts intra-state GST', () => {
    const invoice = inclusiveInvoiceBreakdown(
      gstService,
      [
        {
          description: 'Repair service',
          quantity: 1,
          unitPrice: 249,
          taxPercent: 18,
          classificationCode: '998715',
          classificationType: 'SAC',
        },
      ],
      'INTRA',
    );

    expect(invoice.totalAmount).toBe(249);
    expect(invoice.taxableValue).toBe(211.02);
    expect(invoice.cgstAmount).toBe(18.99);
    expect(invoice.sgstAmount).toBe(18.99);
    expect(invoice.igstAmount).toBe(0);
  });

  it('default (shop) mode: keeps a ₹845 GST-inclusive item at ₹845', () => {
    const invoice = inclusiveInvoiceBreakdown(
      gstService,
      [
        {
          description: 'Spare part',
          quantity: 1,
          unitPrice: 845,
          taxPercent: 18,
          classificationCode: '8415',
          classificationType: 'HSN',
        },
      ],
      'INTRA',
    );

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
    const invoice = inclusiveInvoiceBreakdown(
      gstService,
      [
        {
          description: 'Spare part',
          quantity: 2,
          unitPrice: 845,
          taxPercent: 18,
          classificationCode: '8415',
          classificationType: 'HSN',
        },
      ],
      'INTRA',
    );

    expect(invoice.totalAmount).toBe(1690);
    expect(invoice.lineItems[0].amount).toBe(1690);
    expect(invoice.taxableValue).toBe(1432.2);
    expect(invoice.taxAmount).toBe(257.8);
    expect(invoice.cgstAmount).toBe(128.9);
    expect(invoice.sgstAmount).toBe(128.9);
  });

  it('default (shop) mode: ₹249 + ₹845 inclusive lines stay ₹1,094', () => {
    const invoice = inclusiveInvoiceBreakdown(
      gstService,
      [
        {
          description: 'Repair service',
          quantity: 1,
          unitPrice: 249,
          taxPercent: 18,
          classificationCode: '998715',
          classificationType: 'SAC',
        },
        {
          description: 'Spare part',
          quantity: 1,
          unitPrice: 845,
          taxPercent: 18,
          classificationCode: '8415',
          classificationType: 'HSN',
        },
      ],
      'INTRA',
    );

    expect(invoice.totalAmount).toBe(1094);
    expect(invoice.taxableValue).toBe(927.12);
    expect(invoice.taxAmount).toBe(166.88);
    expect(invoice.cgstAmount).toBe(83.44);
    expect(invoice.sgstAmount).toBe(83.44);
  });

  describe('repair bill: service price includes GST, spare parts get GST on top', () => {
    const service = {
      description: 'Repair service',
      quantity: 1,
      unitPrice: 249,
      taxPercent: 18,
      classificationCode: '998715',
      classificationType: 'SAC' as const,
    };
    const part = {
      description: 'Spare part',
      quantity: 1,
      unitPrice: 100,
      taxPercent: 18,
      classificationCode: '8532',
      classificationType: 'HSN' as const,
      priceMode: 'EXCLUSIVE' as const,
    };

    it('₹249 service: taxable 211.02, CGST 18.99, SGST 18.99, total 249.00', () => {
      const invoice = inclusiveInvoiceBreakdown(gstService, [service], 'INTRA');
      expect(invoice.taxableValue).toBe(211.02);
      expect(invoice.cgstAmount).toBe(18.99);
      expect(invoice.sgstAmount).toBe(18.99);
      expect(invoice.totalAmount).toBe(249);
    });

    it('₹100 spare part: taxable 100, CGST 9, SGST 9, customer pays 118', () => {
      const invoice = inclusiveInvoiceBreakdown(gstService, [part], 'INTRA');
      expect(invoice.lineItems[0]).toMatchObject({
        taxableAmount: 100,
        cgstAmount: 9,
        sgstAmount: 9,
        amount: 118,
        priceMode: 'EXCLUSIVE',
      });
      expect(invoice.totalAmount).toBe(118);
    });

    it('₹249 service + ₹100 part on one bill: total 367', () => {
      const invoice = inclusiveInvoiceBreakdown(
        gstService,
        [service, part],
        'INTRA',
      );
      expect(invoice.taxableValue).toBe(311.02);
      expect(invoice.cgstAmount).toBe(27.99);
      expect(invoice.sgstAmount).toBe(27.99);
      expect(invoice.totalAmount).toBe(367);
      expect(invoice.priceMode).toBeUndefined();
    });

    it('anti case: the service price is never grossed up and the part is never reduced', () => {
      const invoice = inclusiveInvoiceBreakdown(
        gstService,
        [service, part],
        'INTRA',
      );
      expect(invoice.lineItems[0].amount).toBe(249); // not 293.82
      expect(invoice.lineItems[1].taxableAmount).toBe(100); // not 84.75
    });

    it('anti case: inter-state part bills IGST on top, no CGST/SGST', () => {
      const invoice = inclusiveInvoiceBreakdown(gstService, [part], 'INTER');
      expect(invoice.igstAmount).toBe(18);
      expect(invoice.cgstAmount).toBe(0);
      expect(invoice.totalAmount).toBe(118);
    });

    it('anti case: a warranty-covered part adds no GST', () => {
      const invoice = inclusiveInvoiceBreakdown(
        gstService,
        [{ ...part, unitPrice: 0, warrantyCovered: true }],
        'INTRA',
      );
      expect(invoice.taxAmount).toBe(0);
      expect(invoice.totalAmount).toBe(0);
    });

    it('anti case: a discount on a part lowers the taxable value before GST is added', () => {
      const invoice = inclusiveInvoiceBreakdown(
        gstService,
        [{ ...part, discountAmount: 10 }],
        'INTRA',
      );
      expect(invoice.lineItems[0]).toMatchObject({
        taxableAmount: 90,
        taxAmount: 16.2,
        amount: 106.2,
      });
    });

    it('anti case: a part with no GST rate is flagged, not taxed by guess', () => {
      const invoice = inclusiveInvoiceBreakdown(
        gstService,
        [{ ...part, taxPercent: undefined }],
        'INTRA',
      );
      expect(invoice.taxConfigurationComplete).toBe(false);
      expect(invoice.totalAmount).toBe(100);
    });
  });

  it('publishes Fixxer services as GST-inclusive in the rates contract', () => {
    const rates = gstService.listStandardRates();
    expect(rates.priceModeDefault).toBe('INCLUSIVE');
    expect(rates.fixxerServices.priceMode).toBe('INCLUSIVE');
    expect(rates.fixxerServices.basis).not.toMatch(/add GST on top/i);
  });

  it('keeps a ₹100 item at ₹100 with the engine rounding split', () => {
    const invoice = inclusiveInvoiceBreakdown(
      gstService,
      [
        {
          description: 'Part',
          quantity: 1,
          unitPrice: 100,
          taxPercent: 18,
          classificationCode: '8415',
          classificationType: 'HSN',
        },
      ],
      'INTRA',
    );

    expect(invoice.totalAmount).toBe(100);
    expect(invoice.taxableValue).toBe(84.75);
    expect(invoice.cgstAmount).toBe(7.63);
    expect(invoice.sgstAmount).toBe(7.62);
  });

  it('preserves the ₹349 gross total and sums per-line rounded tax', () => {
    const invoice = inclusiveInvoiceBreakdown(
      gstService,
      [
        {
          description: 'Service',
          quantity: 1,
          unitPrice: 249,
          taxPercent: 18,
          classificationCode: '998715',
        },
        {
          description: 'Part',
          quantity: 1,
          unitPrice: 100,
          taxPercent: 18,
          classificationCode: '8415',
        },
      ],
      'INTRA',
    );

    expect(invoice.totalAmount).toBe(349);
    expect(invoice.taxableValue).toBe(295.77);
    expect(invoice.cgstAmount).toBe(26.62);
    expect(invoice.sgstAmount).toBe(26.61);
    expect(invoice.taxableValue + invoice.taxAmount).toBe(invoice.totalAmount);
  });

  it('uses IGST for inter-state supply without changing the gross amount', () => {
    const invoice = inclusiveInvoiceBreakdown(
      gstService,
      [
        {
          description: 'Part',
          quantity: 1,
          unitPrice: 100,
          taxPercent: 18,
          classificationCode: '8415',
        },
      ],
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
      {
        description: 'Part',
        quantity: 1.5,
        unitPrice: 100,
        taxPercent: 18,
        classificationCode: '8415',
      },
    ]);

    expect(invoice.totalAmount).toBe(150);
    expect(invoice.lineItems[0].quantity).toBe(1.5);
    expect(invoice.taxableValue).toBe(127.12);
    expect(invoice.taxAmount).toBe(22.88);
  });

  it('extracts GST but does not invent components without place-of-supply data', () => {
    const invoice = inclusiveInvoiceBreakdown(gstService, [
      {
        description: 'Part',
        quantity: 1,
        unitPrice: 100,
        taxPercent: 18,
        classificationCode: '8415',
      },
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
