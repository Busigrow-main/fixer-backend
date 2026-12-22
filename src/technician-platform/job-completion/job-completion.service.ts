import { PayService } from '../../pay/pay.service';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types, ClientSession } from 'mongoose';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { BookingsService } from '../../bookings/bookings.service';
import { TechniciansService } from '../../technicians/technicians.service';
import { TechnicianEngineService } from '../../technician-engine/technician-engine.service';
import { EarningsService } from '../earnings/earnings.service';
import type { PaymentDto } from '../../money/money.dto';
import { MoneyService } from '../../money/money.service';
import type {
  CollectedPayment,
  PaymentMethod,
} from '../../money/money.service';
import { VisitsService } from '../../visits/visits.service';
import { resolveTechnicianId } from '../common/technician-id.util';
import { stripFixxerCodeSecrets } from '../../bookings/fixxer-code';
import { omitTechnicianForbiddenBookingFields } from '../../bookings/booking-change-history';

function presentCompletionBooking(booking: any) {
  return omitTechnicianForbiddenBookingFields(stripFixxerCodeSecrets(booking));
}
import { SELF_PART_PLATFORM_FEE } from '../constants';
import {
  collectPartsFromVisits,
  computeTechnicianSettlement,
  buildTechnicianPayoutLines,
} from '../settlement';
import {
  Booking,
  BookingDocument,
} from '../../bookings/schemas/booking.schema';
import {
  SparePartUsage,
  SparePartUsageDocument,
} from '../../visits/schemas/spare-part-usage.schema';

@Injectable()
export class JobCompletionService {
  constructor(
    private bookingsService: BookingsService,
    private earningsService: EarningsService,
    private money: MoneyService,
    private visitsService: VisitsService,
    private techniciansService: TechniciansService,
    private technicianEngine: TechnicianEngineService,
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
    @InjectModel(SparePartUsage.name)
    private sparePartUsageModel: Model<SparePartUsageDocument>,
    private readonly pay: PayService,
  ) {}

  async generateOtp(jobId: string, technicianId: string) {
    const booking = await this.getOwnedBooking(jobId, technicianId);
    if (!booking.otpRequired) {
      throw new BadRequestException('OTP not required for this job');
    }

    const otp = crypto.randomInt(100000, 999999).toString();
    const completionOtpHash = await bcrypt.hash(otp, 10);

    await this.bookingModel.findByIdAndUpdate(jobId, {
      completionOtpHash,
      completionOtpExpiresAt: new Date(Date.now() + 10 * 60 * 1000),
      completionOtpVerified: false,
    });

    // TODO: send SMS to customer at booking.contactPhone
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[JOB OTP] ${jobId}: ${otp}`);
    }

    return {
      sent: true,
      devOtp: process.env.NODE_ENV !== 'production' ? otp : undefined,
    };
  }

  async verifyOtp(jobId: string, technicianId: string, otp: string) {
    const booking = await this.getOwnedBooking(jobId, technicianId);

    if (!booking.completionOtpHash) {
      throw new BadRequestException('OTP not generated');
    }
    if (
      booking.completionOtpExpiresAt &&
      booking.completionOtpExpiresAt < new Date()
    ) {
      throw new BadRequestException('OTP expired');
    }

    const valid = await bcrypt.compare(otp, booking.completionOtpHash);
    if (!valid) throw new BadRequestException('Invalid OTP');

    return presentCompletionBooking(
      (
        await this.bookingModel.findByIdAndUpdate(
          jobId,
          {
            completionOtpVerified: true,
            completionOtpVerifiedAt: new Date(),
          },
          { returnDocument: 'after' },
        )
      )?.toObject?.() ?? null,
    );
  }

  async uploadSignature(
    jobId: string,
    technicianId: string,
    signatureUrl: string,
  ) {
    await this.getOwnedBooking(jobId, technicianId);
    return presentCompletionBooking(
      (
        await this.bookingModel.findByIdAndUpdate(
          jobId,
          { customerSignatureUrl: signatureUrl },
          { returnDocument: 'after' },
        )
      )?.toObject?.() ?? null,
    );
  }

  async submitCompletion(
    jobId: string,
    technicianId: string,
    payload: {
      labourCharge?: number;
      partsCharge?: number;
      remarks: string;
      images: string[];
    },
  ) {
    const booking = await this.getOwnedBooking(jobId, technicianId);

    const remarks =
      payload.remarks ||
      booking.jobDetails?.diagnosis ||
      booking.completionData?.remarks ||
      '';

    await this.bookingModel.findByIdAndUpdate(jobId, {
      $set: {
        'completionData.remarks': remarks,
        'completionData.images':
          payload.images || booking.completionData?.images || [],
        jobSheetUpdatedAt: new Date(),
        jobSheetUpdatedBy: 'TECHNICIAN',
      },
      $inc: { jobSheetRevision: 1 },
    });

    // Single source of truth: recompute invoice from visits/catalog
    return this.bookingsService.generateInvoiceData(jobId, {
      returnDetail: false,
    });
  }

  /**
   * Admin records the payment of a staff job (the admin panel stands in for the app).
   * Same transaction as the technician's payment; the amounts must add up to the bill.
   */
  async recordAdminPayment(
    bookingId: string,
    payments: PaymentDto[],
    adminId: string,
  ) {
    if (!Types.ObjectId.isValid(bookingId)) {
      throw new NotFoundException('Booking not found');
    }
    const booking = await this.bookingModel.findById(bookingId).lean().exec();
    if (!booking) throw new NotFoundException('Booking not found');
    if (!booking.technicianId) {
      throw new BadRequestException(
        'Assign a technician before recording payment',
      );
    }
    // Completing needs the customer's code; payment must not be a way around it.
    if (!['COMPLETED', 'PAYMENT_COLLECTED'].includes(String(booking.status))) {
      throw new BadRequestException(
        'Complete the job with the customer code before recording payment',
      );
    }
    return this.recordPayment(
      bookingId,
      String(booking.technicianId),
      // Any cash in a split bill has to be handed over, so CASH names the job.
      payments.some((p) => p.method === 'CASH') ? 'CASH' : payments[0].method,
      { payments, recordedBy: adminId, recordedByRole: 'ADMIN' },
    );
  }

  async recordPayment(
    jobId: string,
    technicianId: string,
    method: PaymentMethod,
    by: {
      payments?: PaymentDto[];
      recordedBy?: string;
      recordedByRole?: 'ADMIN' | 'TECHNICIAN';
    } = {},
  ) {
    const booking = await this.getOwnedBooking(jobId, technicianId);

    const paymentStatusMap: Record<string, string> = {
      CASH: 'PAID_CASH',
      UPI: 'PAID_ONLINE',
      CARD: 'PAID_ONLINE',
    };

    const billed = await this.bookingsService.generateInvoiceData(jobId, {
      returnDetail: false,
    });
    const invoice = billed?.invoiceData || booking.invoiceData;
    await this.bookingsService.ensureSequentialInvoiceNumber(
      jobId,
      (booking as any).jobDetails?.invoiceNumber,
    );
    // Amounts are rupees on the invoice and paise on the receipt.
    const billPaise = Math.round(Number(invoice?.totalAmount || 0) * 100);
    const payments: CollectedPayment[] = by.payments?.map((payment) => ({
      method: payment.method,
      amountPaise: Math.round(payment.amount * 100),
      reference: payment.reference?.trim() || undefined,
    })) ?? [{ method, amountPaise: billPaise }];
    const paidPaise = payments.reduce((sum, p) => sum + p.amountPaise, 0);
    if (paidPaise !== billPaise) {
      throw new BadRequestException(
        `Amount ₹${paidPaise / 100} does not match the bill total ₹${billPaise / 100}`,
      );
    }
    const visits = await this.visitsService.findByBooking(jobId);
    const earnedAt = new Date();
    // A retry keeps the rates of the first payment.
    const pay = await this.pay.ratesFor(
      technicianId,
      booking.paidAt || earnedAt,
    );
    const settlement = computeTechnicianSettlement({
      rates: pay.rates,
      serviceTotal: invoice?.serviceTotal || 0,
      // The service line is first on the invoice whenever there is a service charge.
      serviceTaxPercent: invoice?.serviceTotal
        ? invoice?.lineItems?.[0]?.taxPercent
        : undefined,
      additionalCharges: invoice?.additionalCharges || [],
      parts: collectPartsFromVisits(visits as any[]),
    });

    // Payment status and every ledger line commit together or not at all.
    // Lines are keyed by sourceKey, so a retry after a crash adds only what
    // is missing and never pays a line twice.
    // Assigned inside the transaction callback (the cast stops TS narrowing it to null).
    let updated = null as BookingDocument | null;
    const session = await this.bookingModel.db.startSession();
    try {
      await session.withTransaction(async () => {
        updated = await this.bookingModel.findByIdAndUpdate(
          jobId,
          {
            jobPaymentMethod: method,
            paymentStatus: paymentStatusMap[method],
            status: 'PAYMENT_COLLECTED',
            isBilled: true,
            // A retry keeps the first payment time.
            paidAt: booking.paidAt || earnedAt,
          },
          { returnDocument: 'after', session },
        );
        // ₹0 bills (warranty work) collect nothing, so they get no receipt.
        if (billPaise > 0)
          await this.money.recordCollections(
            {
              bookingId: jobId,
              branchId: booking.branchId,
              payments,
              recordedBy: by.recordedBy || technicianId,
              recordedByRole: by.recordedByRole || 'TECHNICIAN',
              recordedAt: earnedAt,
            },
            session,
          );
        // Jobs paid before sourceKey existed keep their original lines.
        if (!(await this.earningsService.hasLegacyJobPayout(jobId, session))) {
          await this.earningsService.postJobLines(
            {
              technicianId,
              bookingId: jobId,
              paymentMethod: method,
              earnedAt,
              rateRef: pay.ref,
              lines: buildTechnicianPayoutLines(settlement, jobId).map(
                (line) => ({
                  ...line,
                  sourceKey: `${jobId}:${line.type}:${line.line}`,
                }),
              ),
            },
            session,
          );
        }
        await this.applySelfPartFees(jobId, technicianId, method, session);
      });
    } finally {
      await session.endSession();
    }
    await this.completeVisitsAndDeductStock(jobId);

    // Engine owns availability reset on payment (same as status → PAYMENT_COLLECTED).
    try {
      await this.technicianEngine.applyStatusStepAvailability(
        technicianId,
        'PAYMENT_COLLECTED',
      );
    } catch (err) {
      console.error(
        'Failed to release technician availability after payment:',
        err,
      );
    }

    return presentCompletionBooking(updated?.toObject?.() ?? updated);
  }

  async closeJob(jobId: string, technicianId: string, fixxerCode?: string) {
    const booking = await this.getOwnedBooking(jobId, technicianId);
    await this.bookingsService.requireFixxerCode(jobId, fixxerCode);

    const verified =
      booking.completionOtpVerified || !!booking.customerSignatureUrl;
    const paymentDone = ['PAID_CASH', 'PAID_ONLINE'].includes(
      booking.paymentStatus,
    );

    if (!verified || !paymentDone) {
      throw new BadRequestException(
        'Cannot close job: OTP/signature and payment must be completed',
      );
    }

    // Safety net if fees somehow missed at payment
    await this.applySelfPartFees(
      jobId,
      technicianId,
      (booking.jobPaymentMethod as 'CASH' | 'UPI' | 'CARD') || 'CASH',
    );

    try {
      await this.bookingsService.registerWarrantiesOnComplete(jobId);
    } catch (err) {
      console.error('Part warranty registration on close failed:', err);
    }

    await this.bookingsService.ensureSequentialInvoiceNumber(
      jobId,
      (booking as any).jobDetails?.invoiceNumber,
    );
    const closed = await this.bookingModel.findByIdAndUpdate(
      jobId,
      {
        jobClosed: true,
        jobClosedAt: new Date(),
        jobClosedByTechnicianId: new Types.ObjectId(technicianId),
        isBilled: true,
      },
      { returnDocument: 'after' },
    );

    await this.bookingsService.markAwaitingQualityReview(jobId);

    return presentCompletionBooking(closed?.toObject?.() ?? closed);
  }

  /** Debit ₹100 per pending self-sourced spare-part line, once per usage. */
  private async applySelfPartFees(
    jobId: string,
    technicianId: string,
    paymentMethod: string,
    session?: ClientSession,
  ) {
    const visits = await this.visitsService.findByBooking(jobId);
    for (const visit of visits) {
      for (const usage of (visit.partsUsed || []) as any[]) {
        const isSelf = usage.isThirdParty || usage.sourcedBy === 'SELF';
        if (!isSelf || usage.platformFeeApplied || usage.warrantyCovered)
          continue;

        const fee = usage.platformFeeAmount || SELF_PART_PLATFORM_FEE;
        await this.earningsService.postJobLines(
          {
            technicianId,
            bookingId: jobId,
            paymentMethod,
            earnedAt: new Date(),
            lines: [
              {
                sourceKey: `${jobId}:SELF_PART_FEE:${String(usage._id)}`,
                amount: -Math.abs(fee),
                type: 'SELF_PART_FEE',
                description: `Self-sourced part fee: ${usage.partName || 'part'}`,
              },
            ],
          },
          session,
        );
        await this.sparePartUsageModel.findByIdAndUpdate(
          usage._id,
          {
            platformFeeApplied: true,
            platformFeeAmount: fee,
            sourcedBy: 'SELF',
          },
          { session },
        );
      }
    }
  }

  /** Mark visits COMPLETED so inventory stock is deducted. */
  private async completeVisitsAndDeductStock(jobId: string) {
    const visits = await this.visitsService.findByBooking(jobId);
    for (const visit of visits as any[]) {
      if (visit.status === 'COMPLETED') continue;
      await this.visitsService.updateStatus(String(visit._id), {
        status: 'COMPLETED',
      });
    }
  }

  private async getOwnedBooking(jobId: string, technicianId: string) {
    const booking = await this.bookingModel.findById(jobId).exec();
    if (!booking) throw new NotFoundException('Job not found');
    if (resolveTechnicianId(booking.technicianId) !== technicianId) {
      throw new BadRequestException('Job not assigned to you');
    }
    return booking;
  }
}
