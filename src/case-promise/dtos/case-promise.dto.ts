import {
  IsString,
  IsOptional,
  IsEnum,
  IsISO8601,
  IsMongoId,
  MaxLength,
} from 'class-validator';
import type {
  CasePromiseType,
  CasePromiseStatus,
} from '../schemas/case-promise.schema';
import { OWNER_ROLES, type StaffRole } from '../../auth/staff-roles';
import {
  CONTACT_CHANNELS,
  CONTACT_OUTCOMES,
  CASE_PROMISE_TYPES,
  CASE_PROMISE_STATUSES,
} from '../schemas/case-promise.schema';

export class CreateCasePromiseDto {
  @IsEnum(CASE_PROMISE_TYPES)
  type: CasePromiseType;

  @IsMongoId()
  bookingId: string;

  @IsString()
  @MaxLength(2000)
  @IsOptional()
  description?: string;

  @IsEnum(OWNER_ROLES)
  @IsOptional()
  ownerRole?: StaffRole;

  @IsISO8601({ strict: true })
  @IsOptional()
  dueAt?: string;
}

export class LogContactDto {
  @IsEnum(CONTACT_CHANNELS)
  channel: (typeof CONTACT_CHANNELS)[number];

  @IsEnum(CONTACT_OUTCOMES)
  outcome: (typeof CONTACT_OUTCOMES)[number];

  @IsString()
  @MaxLength(1000)
  @IsOptional()
  note?: string;
}

export class UpdateCasePromiseDto {
  @IsEnum(CASE_PROMISE_STATUSES)
  @IsOptional()
  status?: CasePromiseStatus;

  @IsString()
  @MaxLength(2000)
  @IsOptional()
  resolution?: string;

  @IsEnum(OWNER_ROLES)
  @IsOptional()
  ownerRole?: StaffRole;

  @IsISO8601({ strict: true })
  @IsOptional()
  dueAt?: string;
}

export class CasePromiseQueryDto {
  @IsString()
  @IsOptional()
  bookingId?: string;

  @IsEnum(CASE_PROMISE_TYPES)
  @IsOptional()
  type?: CasePromiseType;

  @IsEnum(CASE_PROMISE_STATUSES)
  @IsOptional()
  status?: CasePromiseStatus;

  @IsString()
  @IsOptional()
  ownerId?: string;

  @IsString()
  @IsOptional()
  page?: string;

  @IsString()
  @IsOptional()
  limit?: string;
}
