import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class ReasonDto {
  @ApiProperty({ example: 'Ordered the wrong model' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  reason: string;
}

export class PhoneBodyDto {
  @ApiProperty({ example: '9876543210' })
  phone: string;
}

export class RefreshTokenDto {
  @ApiProperty()
  refreshToken: string;
}

export class NoteDto {
  @ApiProperty()
  note: string;
}

export class RoleBodyDto {
  @ApiProperty({ enum: ['CUSTOMER', 'ADMIN'] })
  role: 'CUSTOMER' | 'ADMIN';
}

export class ShopSettingsDto {
  @ApiPropertyOptional({
    description: 'When true, customers see Fixxer Shop Under Maintenance',
  })
  @IsOptional()
  @IsBoolean()
  maintenanceEnabled?: boolean;

  @ApiPropertyOptional({
    description: 'Customer-facing maintenance message (max 280 chars)',
  })
  @IsOptional()
  @IsString()
  maintenanceMessage?: string;
}

export class AssignTechnicianDto {
  @ApiProperty()
  technicianId: string;

  @ApiPropertyOptional({
    description: 'Slot start (ISO). Required for Fixxer staff technicians.',
    example: '2026-11-24T06:30:00.000Z',
  })
  scheduledStart?: string;

  @ApiPropertyOptional({
    description: 'Slot end (ISO). Required for Fixxer staff technicians.',
    example: '2026-11-24T08:30:00.000Z',
  })
  scheduledEnd?: string;

  @ApiPropertyOptional({
    description:
      'Override soft warnings such as off duty or outside working hours; busy slots are automatically moved by whole hours',
  })
  override?: boolean;

  @ApiPropertyOptional({ description: 'Required when override is true' })
  reason?: string;
}

export class BookingSlotDto {
  @ApiProperty({ example: '2026-11-24T06:30:00.000Z' })
  scheduledStart: string;

  @ApiProperty({ example: '2026-11-24T08:30:00.000Z' })
  scheduledEnd: string;

  @ApiPropertyOptional({
    description:
      'Override soft warnings such as off duty or outside working hours; busy slots are automatically moved by whole hours',
  })
  override?: boolean;

  @ApiPropertyOptional()
  reason?: string;
}

export class BookingIdDto {
  @ApiProperty()
  bookingId: string;
}

export class TrackingDto {
  @ApiProperty({ example: 'Delhivery' })
  courierName: string;

  @ApiProperty({ example: 'DL123456789' })
  trackingNumber: string;
}

export class StatusReasonDto {
  @ApiProperty({ example: 'PROCESSING' })
  status: string;

  @ApiPropertyOptional({ description: 'Required when status is CANCELLED' })
  reason?: string;
}

export class BookingStatusDto {
  @ApiProperty()
  status: string;

  @ApiPropertyOptional()
  reason?: string;

  @ApiPropertyOptional()
  fixxerCode?: string;
}

export class QualityReviewDto {
  @ApiProperty({ enum: ['APPROVED', 'NEEDS_FOLLOW_UP'] })
  @IsIn(['APPROVED', 'NEEDS_FOLLOW_UP'])
  status: 'APPROVED' | 'NEEDS_FOLLOW_UP';

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  remarks?: string;
}

export class JobStatusDto {
  @ApiProperty()
  status: string;

  @ApiPropertyOptional()
  fixxerCode?: string;
}

export class FixxerCodeDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  fixxerCode?: string;
}

export class ActiveBodyDto {
  @ApiProperty()
  @IsBoolean()
  isActive: boolean;
}

export class PincodeBodyDto {
  @ApiProperty({ example: '800001' })
  pincode: string;
}

export class PhotoUrlDto {
  @ApiProperty()
  photoUrl: string;
}

export class AvailabilityDto {
  @ApiProperty({ enum: ['AVAILABLE', 'UNAVAILABLE', 'ON_JOB'] })
  status: 'AVAILABLE' | 'UNAVAILABLE' | 'ON_JOB';
}

export class OtpBodyDto {
  @ApiProperty({ example: '123456' })
  @IsString()
  otp: string;
}

export class SignatureUrlDto {
  @ApiProperty()
  @IsString()
  signatureUrl: string;
}

export class PaymentMethodDto {
  @ApiProperty({ enum: ['CASH', 'UPI', 'CARD'] })
  @IsEnum(['CASH', 'UPI', 'CARD'])
  method: 'CASH' | 'UPI' | 'CARD';
}

export class ArrivalDto {
  @ApiProperty({ example: 25.5941 })
  lat: number;

  @ApiProperty({ example: 85.1376 })
  lng: number;
}

export class PushTokenDto {
  @ApiProperty()
  token: string;
}

export class NotificationReadDto {
  @ApiPropertyOptional({ type: [String] })
  notificationIds?: string[];
}

export class ServiceCategoriesDto {
  @ApiProperty({ type: [String], example: ['ac', 'refrigerator'] })
  categories: string[];
}

export class VerifyOtpDto {
  @ApiProperty({ example: '9876543210' })
  phone: string;

  @ApiProperty({ example: '123456' })
  otp: string;
}
