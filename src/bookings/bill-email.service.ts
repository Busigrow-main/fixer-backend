import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import axios from 'axios';
import { Booking, BookingDocument } from './schemas/booking.schema';
import { EmailService } from '../auth/email.service';
import { buildInvoicePdf } from './invoice-pdf';
import {
  buildBillEmail,
  buildConfirmationEmail,
  buildAssignmentEmail,
} from './templates/bill-email.template';
import { EmailLine, formatInr } from '../mail/email-layout';
import { partWarrantyNote } from './invoice-pdf';

@Injectable()
export class BillEmailService {
  private readonly logger = new Logger(BillEmailService.name);

  constructor(
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
    private readonly email: EmailService,
  ) {}

  async sendConfirmation(
    bookingId: string,
  ): Promise<{ sent: boolean; reason?: string }> {
    const booking = await this.loadBooking(bookingId);
    if (!booking) return { sent: false, reason: 'missing-booking' };
    if (booking.confirmationEmailSentAt)
      return { sent: false, reason: 'already-sent' };

    const email = this.customerEmail(booking);
    if (!email) {
      this.logger.warn(
        `Confirmation not emailed for ${bookingId}: customer has no email`,
      );
      return { sent: false, reason: 'no-email' };
    }

    const view = this.confirmationView(booking);
    const message = buildConfirmationEmail(view);
    await this.email.sendMessage({
      to: email,
      subject: message.subject,
      plainText: message.plainText,
      html: message.html,
    });
    await this.bookingModel.findByIdAndUpdate(bookingId, {
      confirmationEmailSentAt: new Date(),
    });
    this.logger.log(
      `Confirmation emailed to ${email} for booking ${bookingId}`,
    );
    return { sent: true };
  }

  async sendAssignment(
    bookingId: string,
    fixxerCode: string,
  ): Promise<{ sent: boolean; reason?: string }> {
    const booking = await this.loadBooking(bookingId);
    if (!booking) return { sent: false, reason: 'missing-booking' };

    const email = this.customerEmail(booking);
    if (!email) {
      this.logger.warn(
        `Assignment not emailed for ${bookingId}: customer has no email`,
      );
      return { sent: false, reason: 'no-email' };
    }

    const view = this.confirmationView(booking);
    const message = buildAssignmentEmail({ ...view, fixxerCode });
    await this.email.sendMessage({
      to: email,
      subject: message.subject,
      plainText: message.plainText,
      html: message.html,
    });
    await this.bookingModel.findByIdAndUpdate(bookingId, {
      assignmentEmailSentAt: new Date(),
    });
    this.logger.log(`Assignment emailed to ${email} for booking ${bookingId}`);
    return { sent: true };
  }

  async sendForBooking(
    bookingId: string,
  ): Promise<{ sent: boolean; reason?: string }> {
    const booking = await this.loadBooking(bookingId);
    if (!booking) return { sent: false, reason: 'missing-booking' };
    if (booking.closeEmailSentAt)
      return { sent: false, reason: 'already-sent' };

    const email = this.customerEmail(booking);
    if (!email) {
      this.logger.warn(
        `Bill not emailed for ${bookingId}: customer has no email`,
      );
      return { sent: false, reason: 'no-email' };
    }

    const view = this.mailView(booking);
    const signature = await this.loadSignature(booking.customerSignatureUrl);
    const pdf = await buildInvoicePdf({
      invoiceNumber: view.invoiceNumber,
      issuedAt: booking.invoiceData?.generatedAt
        ? new Date(booking.invoiceData.generatedAt)
        : new Date(),
      customerName: view.customerName || 'Customer',
      customerPhone:
        booking.contactPhone || (booking.userId as any)?.phone || '',
      customerEmail: email,
      address: booking.addressData?.text || '',
      pincode: booking.addressData?.zip || '',
      serviceName: view.serviceName,
      brand: booking.productDetails?.brand || '',
      technicianName: view.technicianName || '',
      serviceTotal: Number(booking.invoiceData?.serviceTotal || 0),
      parts: booking.invoiceData?.spareParts || [],
      additionalCharges: booking.invoiceData?.additionalCharges || [],
      lineItems: booking.invoiceData?.lineItems || [],
      partsTotal: Number(booking.invoiceData?.partsTotal || 0),
      totalAmount: view.total,
      taxableValue: Number(booking.invoiceData?.taxableValue || 0),
      taxPercent: booking.invoiceData?.taxPercent,
      taxAmount: Number(booking.invoiceData?.taxAmount || 0),
      cgstAmount: Number(booking.invoiceData?.cgstAmount || 0),
      sgstAmount: Number(booking.invoiceData?.sgstAmount || 0),
      igstAmount: Number(booking.invoiceData?.igstAmount || 0),
      taxConfigurationComplete: booking.invoiceData?.taxConfigurationComplete,
      supplyType:
        booking.invoiceData?.supplyType === 'INTER' ? 'INTER' : 'INTRA',
      sacCode: booking.invoiceData?.sacCode,
      warrantyPeriod: booking.jobDetails?.warrantyPeriod || '60 Days',
      signature,
    });

    const message = buildBillEmail(view);
    await this.email.sendMessage({
      to: email,
      subject: message.subject,
      plainText: message.plainText,
      html: message.html,
      attachments: [
        {
          name: `${view.invoiceNumber}.pdf`,
          contentType: 'application/pdf',
          contentInBase64: pdf.toString('base64'),
        },
      ],
    });
    await this.bookingModel.findByIdAndUpdate(bookingId, {
      closeEmailSentAt: new Date(),
    });
    this.logger.log(`Bill emailed to ${email} for booking ${bookingId}`);
    return { sent: true };
  }

  private async loadBooking(bookingId: string) {
    return this.bookingModel
      .findById(bookingId)
      .populate('userId')
      .populate('serviceId')
      .populate('technicianId')
      .exec();
  }

  private customerEmail(booking: BookingDocument): string {
    const email = String((booking.userId as any)?.email || '')
      .trim()
      .toLowerCase();
    return email.includes('@') ? email : '';
  }

  private confirmationView(booking: BookingDocument) {
    const user = booking.userId as any;
    const tech = booking.technicianId as any;
    const id = String(booking._id);
    const skills = Array.isArray(tech?.skills)
      ? tech.skills.filter(Boolean).join(' · ')
      : '';
    return {
      customerName: user?.fullName || '',
      repairCode: `#${id.slice(-6).toUpperCase()}`,
      serviceName: (booking.serviceId as any)?.name || 'Appliance repair',
      address: [booking.addressData?.text, booking.addressData?.zip]
        .filter(Boolean)
        .join(', '),
      schedule: [booking.preferredVisitDate, booking.preferredVisitSlot]
        .filter(Boolean)
        .join(' · '),
      notes: String(booking.description || '').trim(),
      technicianName: tech?.name || '',
      technicianPhone: tech?.phone || '',
      technicianSkills: skills,
    };
  }

  private mailView(booking: BookingDocument) {
    const user = booking.userId as any;
    const invoice = booking.invoiceData || ({} as any);
    const id = String(booking._id);
    const serviceName = (booking.serviceId as any)?.name || 'Appliance repair';
    const partWarranties: string[] = [];
    for (const part of (invoice.spareParts || []) as Array<{
      partName?: string;
      quantity?: number;
      cost?: number;
      warrantyCovered?: boolean;
      warrantyMonths?: number;
      serialNumber?: string;
    }>) {
      const cover = partWarrantyNote(part);
      if (cover)
        partWarranties.push(`${part.partName || 'Spare part'} - ${cover}`);
    }

    // Spare parts on a repair bill carry GST on top; service lines include it.
    const gstAddedOnTop = ((invoice.lineItems || []) as any[]).some(
      (line) => line.priceMode === 'EXCLUSIVE',
    );
    const totalsWord = gstAddedOnTop ? '' : ' included';
    const lines: EmailLine[] = invoice.lineItems?.length
      ? (invoice.lineItems as any[]).map((line) => {
          const word = line.priceMode === 'EXCLUSIVE' ? 'added' : 'included';
          return {
            label: line.description || 'Repair charge',
            detail: [
              `Qty ${line.quantity ?? 1}`,
              `${formatInr(Number(line.unitPrice) || 0)} each`,
              line.classificationCode
                ? `${line.classificationType || 'HSN/SAC'} ${line.classificationCode}`
                : '',
              line.taxableAmount == null
                ? 'GST configuration pending'
                : `Taxable ${formatInr(Number(line.taxableAmount) || 0)}`,
              line.taxPercent != null
                ? `GST ${Number(line.taxPercent)}% ${word}`
                : '',
              line.supplyType === 'INTER' || invoice.supplyType === 'INTER'
                ? `IGST ${word} ${formatInr(Number(line.igstAmount))}`
                : (line.supplyType === 'INTRA' ||
                      invoice.supplyType === 'INTRA') &&
                    Number(line.taxAmount) > 0
                  ? `CGST ${word} ${formatInr(Number(line.cgstAmount) || 0)} · SGST ${word} ${formatInr(Number(line.sgstAmount) || 0)}`
                  : Number(line.taxAmount) > 0
                    ? `GST ${word} ${formatInr(Number(line.taxAmount))} · supply type pending`
                    : '',
              Number(line.discountAmount) > 0
                ? `Discount ${formatInr(Number(line.discountAmount))}`
                : '',
            ]
              .filter(Boolean)
              .join(' · '),
            amount: Number(line.grossAmount ?? line.amount) || 0,
          };
        })
      : [
          {
            label: serviceName,
            detail: 'Service charge',
            amount: Number(invoice.serviceTotal || 0),
          },
          ...(invoice.spareParts || []).map((part: any) => {
            const quantity = Number(part.quantity) || 1;
            const unitPrice = part.warrantyCovered ? 0 : Number(part.cost) || 0;
            return {
              label: part.partName || 'Spare part',
              detail: `Qty ${quantity} · ${formatInr(unitPrice)} each`,
              amount: unitPrice * quantity,
            };
          }),
          ...(invoice.additionalCharges || [])
            .filter((charge: any) => charge?.label)
            .map((charge: any) => ({
              label: charge.label,
              detail: 'Other charge',
              amount: Number(charge.amount) || 0,
            })),
        ];

    const taxPercent =
      invoice.taxPercent == null ? undefined : Number(invoice.taxPercent);
    const gstSummary = [
      Number(invoice.taxableValue) > 0
        ? `Taxable value: ${formatInr(Number(invoice.taxableValue))}`
        : '',
      invoice.supplyType === 'INTER' || Number(invoice.igstAmount) > 0
        ? `IGST${taxPercent == null ? '' : ` ${taxPercent}%`}${totalsWord}: ${formatInr(Number(invoice.igstAmount))}`
        : (invoice.supplyType === 'INTRA' ||
              Number(invoice.cgstAmount) > 0 ||
              Number(invoice.sgstAmount) > 0) &&
            Number(invoice.taxAmount) > 0
          ? `CGST${taxPercent == null ? '' : ` ${taxPercent / 2}%`}${totalsWord}: ${formatInr(Number(invoice.cgstAmount) || 0)}`
          : '',
      Number(invoice.taxAmount) > 0 &&
      invoice.supplyType !== 'INTER' &&
      Number(invoice.igstAmount) === 0 &&
      (invoice.supplyType === 'INTRA' ||
        Number(invoice.cgstAmount) > 0 ||
        Number(invoice.sgstAmount) > 0)
        ? `SGST${taxPercent == null ? '' : ` ${taxPercent / 2}%`}${totalsWord}: ${formatInr(Number(invoice.sgstAmount) || 0)}`
        : '',
      Number(invoice.taxAmount) > 0 &&
      invoice.supplyType !== 'INTER' &&
      invoice.supplyType !== 'INTRA' &&
      Number(invoice.igstAmount) === 0 &&
      Number(invoice.cgstAmount) === 0 &&
      Number(invoice.sgstAmount) === 0
        ? `Total GST${totalsWord}: ${formatInr(Number(invoice.taxAmount))} · supply type pending`
        : '',
      invoice.taxConfigurationComplete === false
        ? 'GST rate, HSN/SAC, or place-of-supply configuration is pending for some lines.'
        : '',
    ].filter(Boolean);
    const total = Number(invoice.totalAmount || 0);
    const schedule = [booking.preferredVisitDate, booking.preferredVisitSlot]
      .filter(Boolean)
      .join(' · ');
    return {
      customerName: user?.fullName || '',
      repairCode: `#${id.slice(-6).toUpperCase()}`,
      invoiceNumber:
        booking.jobDetails?.invoiceNumber?.trim() ||
        `FX-${id.slice(-8).toUpperCase()}`,
      serviceName,
      address: [booking.addressData?.text, booking.addressData?.zip]
        .filter(Boolean)
        .join(', '),
      schedule,
      technicianName: (booking.technicianId as any)?.name || '',
      lines,
      total,
      totalLabel: 'Total payable',
      partWarranties,
      gstSummary,
      ...(gstAddedOnTop
        ? {
            gstNote:
              'Service prices include GST. GST on spare parts is added on top. The total is the final amount payable.',
          }
        : {}),
    };
  }
  private async loadSignature(url?: string): Promise<Buffer | null> {
    if (!url) return null;
    try {
      if (url.startsWith('data:image')) {
        const encoded = url.split(',')[1];
        return encoded ? Buffer.from(encoded, 'base64') : null;
      }
      if (url.startsWith('http://') || url.startsWith('https://')) {
        const response = await axios.get<ArrayBuffer>(url, {
          responseType: 'arraybuffer',
          timeout: 8000,
          maxContentLength: 2_000_000,
        });
        return Buffer.from(response.data);
      }
    } catch (error) {
      this.logger.warn(`Could not load customer signature: ${error}`);
    }
    return null;
  }
}
