import PDFDocument from 'pdfkit';

export type InvoicePdfInput = {
  invoiceNumber: string;
  issuedAt: Date;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  address: string;
  pincode: string;
  serviceName: string;
  brand: string;
  technicianName: string;
  serviceTotal: number;
  parts: {
    partName: string;
    quantity: number;
    cost: number;
    serialNumber?: string;
    warrantyMonths?: number;
    warrantyCovered?: boolean;
  }[];
  additionalCharges: { label: string; amount: number }[];
  partsTotal: number;
  totalAmount: number;
  lineItems?: {
    description?: string;
    quantity?: number;
    unitPrice?: number;
    amount?: number;
    grossAmount?: number;
    taxableAmount?: number;
    taxPercent?: number;
    taxAmount?: number;
    cgstAmount?: number;
    sgstAmount?: number;
    igstAmount?: number;
    discountAmount?: number;
    classificationCode?: string;
    classificationType?: 'HSN' | 'SAC';
    warrantyCovered?: boolean;
    supplyType?: 'INTRA' | 'INTER';
    priceMode?: 'INCLUSIVE' | 'EXCLUSIVE';
  }[];
  taxableValue?: number;
  taxPercent?: number;
  taxAmount?: number;
  cgstAmount?: number;
  sgstAmount?: number;
  igstAmount?: number;
  sacCode?: string;
  taxConfigurationComplete?: boolean;
  supplyType?: 'INTRA' | 'INTER';
  warrantyPeriod: string;
  signature?: Buffer | null;
};

const RED = '#C8102E';
const INK = '#1A1A1C';
const MUTED = '#64646B';

export function partWarrantyNote(part: {
  warrantyMonths?: number;
  warrantyCovered?: boolean;
}): string {
  if (part.warrantyCovered) return 'Warranty replacement · no charge';
  const months = Number(part.warrantyMonths) || 0;
  if (months > 0) return `${months}-month part warranty`;
  return '';
}

function inr(amount: number): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
  return `Rs. ${formatted}`;
}

export function buildInvoicePdf(input: InvoicePdfInput): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 48 });
    const chunks: Buffer[] = [];
    doc.on('data', (chunk) => chunks.push(chunk as Buffer));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    doc.rect(0, 0, doc.page.width, 92).fill(RED);
    doc
      .fillColor('#FFFFFF')
      .font('Helvetica-Bold')
      .fontSize(26)
      .text('Fixxer', 48, 28);
    doc
      .font('Helvetica')
      .fontSize(10)
      .text(
        'Cool Air Refrigeration · MLA Colony, Raja Bazar, Patna 800014, Bihar',
        48,
        58,
      );
    doc
      .font('Helvetica')
      .fontSize(9)
      .text('GSTIN: 10AHKPR1007K2ZM · +91 70047 71388', 48, 73);

    doc
      .fillColor(INK)
      .font('Helvetica-Bold')
      .fontSize(16)
      .text('Service bill', 48, 112);
    doc.font('Helvetica').fontSize(10).fillColor(MUTED);
    doc.text(`Invoice no.  ${input.invoiceNumber}`, 48, 136);
    doc.text(
      `Date  ${input.issuedAt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`,
      48,
      152,
    );

    doc
      .fillColor(INK)
      .font('Helvetica-Bold')
      .fontSize(11)
      .text('Bill to', 48, 184);
    doc.font('Helvetica').fontSize(10).fillColor(INK);
    doc.text(input.customerName || 'Customer', 48, 202);
    doc.fillColor(MUTED);
    doc.text(input.customerPhone || '—', 48, 216);
    doc.text(input.customerEmail || '—', 48, 230);
    doc.text(
      `${input.address || '—'}${input.pincode ? `, ${input.pincode}` : ''}`,
      48,
      244,
      {
        width: 320,
      },
    );

    doc
      .fillColor(INK)
      .font('Helvetica-Bold')
      .fontSize(11)
      .text('Job', 380, 184);
    doc.font('Helvetica').fontSize(10).fillColor(MUTED);
    doc.text(input.serviceName || 'Appliance repair', 380, 202, { width: 160 });
    doc.text(input.brand ? `Brand  ${input.brand}` : '', 380, 230, {
      width: 160,
    });
    doc.text(
      input.technicianName ? `Technician  ${input.technicianName}` : '',
      380,
      246,
      {
        width: 160,
      },
    );

    let y = 290;
    doc.rect(48, y, 500, 22).fill('#FDE7E9');
    doc.fillColor(RED).font('Helvetica-Bold').fontSize(9);
    doc.text('Description', 56, y + 6);
    doc.text('Qty', 320, y + 6);
    doc.text('Rate', 370, y + 6);
    doc.text('Amount', 450, y + 6);
    y += 28;

    const legacyRows: {
      label: string;
      note: string;
      qty: string;
      rate: number;
      amount: number;
    }[] = [
      {
        label: input.serviceName || 'Service charge',
        note: '',
        qty: '1',
        rate: input.serviceTotal,
        amount: input.serviceTotal,
      },
      ...input.parts.map((part) => {
        const qty = part.quantity || 1;
        const rate = part.warrantyCovered ? 0 : part.cost || 0;
        const serial = part.serialNumber ? `Serial ${part.serialNumber}` : '';
        const cover = partWarrantyNote(part);
        return {
          label: part.partName || 'Spare part',
          note: [serial, cover].filter(Boolean).join(' · '),
          qty: String(qty),
          rate,
          amount: rate * qty,
        };
      }),
      ...input.additionalCharges.map((charge) => ({
        label: charge.label || 'Additional charge',
        note: '',
        qty: '1',
        rate: charge.amount || 0,
        amount: charge.amount || 0,
      })),
    ];
    // Spare parts on a repair bill carry GST on top; service lines include it.
    const gstAddedOnTop = (input.lineItems || []).some(
      (line) => line.priceMode === 'EXCLUSIVE',
    );
    const totalsWord = gstAddedOnTop ? '' : ' included';
    const rows = input.lineItems?.length
      ? input.lineItems.map((line) => {
          const word = line.priceMode === 'EXCLUSIVE' ? 'added' : 'included';
          const rate = Number(line.unitPrice) || 0;
          const tax = Number(line.taxPercent);
          const lineSupplyType = line.supplyType || input.supplyType;
          const taxNote =
            line.taxableAmount == null
              ? 'GST configuration pending'
              : [
                  `Taxable ${inr(line.taxableAmount)}`,
                  Number.isFinite(tax) ? `GST ${tax}% ${word}` : '',
                  lineSupplyType === 'INTER'
                    ? `IGST ${word} ${inr(Number(line.igstAmount))}`
                    : lineSupplyType === 'INTRA' && Number(line.taxAmount) > 0
                      ? `CGST ${word} ${inr(Number(line.cgstAmount) || 0)} · SGST ${word} ${inr(Number(line.sgstAmount) || 0)}`
                      : Number(line.taxAmount) > 0
                        ? `GST ${word} ${inr(Number(line.taxAmount))} · supply type pending`
                        : '',
                ]
                  .filter(Boolean)
                  .join(' · ');
          return {
            label: line.description || 'Repair charge',
            note: [
              line.classificationCode
                ? `${line.classificationType || 'HSN/SAC'} ${line.classificationCode}`
                : '',
              taxNote,
              Number(line.discountAmount) > 0
                ? `Discount ${inr(Number(line.discountAmount))}`
                : '',
              line.warrantyCovered
                ? 'Warranty replacement · no customer charge'
                : '',
            ]
              .filter(Boolean)
              .join(' · '),
            qty: String(line.quantity ?? 1),
            rate,
            amount: Number(line.grossAmount ?? line.amount) || 0,
          };
        })
      : legacyRows;

    doc.font('Helvetica').fontSize(10).fillColor(INK);
    for (const row of rows) {
      doc.fillColor(INK).fontSize(10).text(row.label, 56, y, { width: 250 });
      doc.text(row.qty, 320, y);
      doc.text(inr(row.rate), 360, y, { width: 70 });
      doc.text(inr(row.amount), 430, y, { width: 110, align: 'right' });
      if (row.note) {
        doc
          .fontSize(8)
          .fillColor(RED)
          .text(row.note, 56, y + 13, { width: 250 });
        y += 32;
      } else {
        y += 20;
      }
    }

    y += 8;
    doc.moveTo(48, y).lineTo(548, y).strokeColor('#E8E8EA').stroke();
    y += 14;
    doc.font('Helvetica').fontSize(9).fillColor(MUTED);
    if (input.sacCode) {
      doc.text(`SAC ${input.sacCode}`, 56, y);
    }
    const taxable = Number(input.taxableValue) || 0;
    const taxAmount = Number(input.taxAmount) || 0;
    if (taxable > 0 || taxAmount > 0) {
      doc.text('Taxable value', 360, y);
      doc.text(inr(taxable), 430, y, { width: 110, align: 'right' });
      y += 14;
    }
    if (taxAmount > 0) {
      if (input.supplyType === 'INTER' || Number(input.igstAmount) > 0) {
        doc.text(
          `IGST${input.taxPercent == null ? '' : ` ${input.taxPercent}%`}${totalsWord}`,
          360,
          y,
        );
        doc.text(inr(input.igstAmount || 0), 430, y, {
          width: 110,
          align: 'right',
        });
      } else if (
        input.supplyType === 'INTRA' ||
        Number(input.cgstAmount) > 0 ||
        Number(input.sgstAmount) > 0
      ) {
        const half =
          input.taxPercent == null ? undefined : input.taxPercent / 2;
        doc.text(`CGST${half == null ? '' : ` ${half}%`}${totalsWord}`, 360, y);
        doc.text(inr(input.cgstAmount || 0), 430, y, {
          width: 110,
          align: 'right',
        });
        y += 14;
        doc.text(`SGST${half == null ? '' : ` ${half}%`}${totalsWord}`, 360, y);
        doc.text(inr(input.sgstAmount || 0), 430, y, {
          width: 110,
          align: 'right',
        });
      } else {
        doc.text('GST included · supply type pending', 330, y, {
          width: 100,
          align: 'right',
        });
        doc.text(inr(taxAmount), 430, y, { width: 110, align: 'right' });
      }
      y += 14;
    }
    if (input.taxConfigurationComplete === false) {
      doc
        .font('Helvetica')
        .fontSize(8)
        .fillColor(MUTED)
        .text(
          'GST rate, HSN/SAC, or place-of-supply configuration is pending for some lines.',
          260,
          y,
          { width: 280, align: 'right' },
        );
      y += 12;
    }
    doc.font('Helvetica-Bold').fontSize(12).fillColor(INK);
    doc.text('Final amount payable (incl. GST)', 300, y, { width: 130 });
    doc.text(inr(input.totalAmount), 430, y, { width: 110, align: 'right' });
    y += 18;
    doc.font('Helvetica').fontSize(8).fillColor(MUTED);
    doc.text(
      gstAddedOnTop
        ? 'Service prices include GST. GST on spare parts is added on top. The total is the final amount payable.'
        : 'Price inclusive of GST. The displayed total is the final amount payable.',
      360,
      y,
      { width: 180, align: 'right' },
    );

    y += 40;
    const covered = input.parts
      .map((part) => {
        const note = partWarrantyNote(part);
        return note ? `${part.partName || 'Spare part'} — ${note}` : '';
      })
      .filter(Boolean);
    doc.font('Helvetica').fontSize(9).fillColor(MUTED);
    doc.text(
      [
        `Warranty: labour for the same fault is covered for ${input.warrantyPeriod || '60 days'} from completion.`,
        covered.length ? `Parts on this bill: ${covered.join('; ')}.` : '',
      ]
        .filter(Boolean)
        .join(' '),
      48,
      y,
      { width: 500 },
    );

    y += 56;
    doc
      .fillColor(INK)
      .font('Helvetica-Bold')
      .fontSize(11)
      .text('Authorised copy', 48, y);
    y += 18;
    if (input.signature) {
      try {
        doc.image(input.signature, 48, y, { fit: [140, 56] });
      } catch {
        doc
          .font('Helvetica')
          .fontSize(9)
          .fillColor(MUTED)
          .text('Signature on file', 48, y);
      }
      doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor(MUTED)
        .text('Customer signature', 48, y + 62);
    } else {
      doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor(MUTED)
        .text(
          'Digitally issued by Fixxer. This copy does not require a wet-ink signature.',
          48,
          y,
          { width: 280 },
        );
    }

    doc
      .font('Helvetica-Bold')
      .fontSize(10)
      .fillColor(INK)
      .text('For Cool Air Refrigeration', 380, y);
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(MUTED)
      .text('Authorised signatory', 380, y + 36);
    doc.text('Cool Air Refrigeration', 380, y + 50);
    doc.text('MLA Colony, Raja Bazar, Patna 800014', 380, y + 64);
    doc.text('+91 70047 71388', 380, y + 78);
    doc.text('GSTIN: 10AHKPR1007K2ZM', 380, y + 92);

    doc.end();
  });
}
