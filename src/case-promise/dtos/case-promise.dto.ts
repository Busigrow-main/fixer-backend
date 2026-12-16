import {
  IsString,
  IsOptional,
  IsEnum,
  IsMongoId,
  MaxLength,
} from 'class-validator';
import type {
  CasePromiseType,
  CasePromiseStatus,
} from '../schemas/case-promise.schema';
import {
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
}

export class UpdateCasePromiseDto {
  @IsEnum(CASE_PROMISE_STATUSES)
  @IsOptional()
  status?: CasePromiseStatus;

  @IsString()
  @MaxLength(2000)
  @IsOptional()
  resolution?: string;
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
