import {
  IsIn,
  IsISO8601,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  NotEquals,
  ValidateIf,
} from 'class-validator';
import { PAY_MODES, type PayMode } from './schemas/pay-terms.schema';

export class CreateRateCardDto {
  @IsIn(['ALL', 'PARTNER', 'FIXXER_STAFF'])
  appliesTo: 'ALL' | 'PARTNER' | 'FIXXER_STAFF';

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(100)
  labourPercent: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(100)
  partsPercent: number;

  @IsISO8601({ strict: true })
  effectiveFrom: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}

export class PayTermsDto {
  @IsMongoId()
  technicianId: string;

  @IsIn(PAY_MODES)
  mode: PayMode;

  @ValidateIf((o: PayTermsDto) => String(o.mode).startsWith('MONTHLY'))
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(1)
  @Max(100000)
  monthlyAmount?: number;

  @ValidateIf((o: PayTermsDto) => o.mode === 'HOURLY')
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(1)
  @Max(10000)
  hourlyRate?: number;

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  effectiveFrom: string;
}

export class PayMonthDto {
  @Matches(/^\d{4}-(0[1-9]|1[0-2])$/, { message: 'month must be YYYY-MM' })
  month: string;
}

export class DecideDto {
  @IsIn(['APPROVE', 'REJECT'])
  decision: 'APPROVE' | 'REJECT';

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  note?: string;
}

export class ProposeAmountDto {
  /** Rupees, signed. */
  @IsNumber({ maxDecimalPlaces: 2 })
  @NotEquals(0)
  @Min(-100000)
  @Max(100000)
  amount: number;
}

export class CreatePayRequestDto extends ProposeAmountDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  key: string;

  @IsMongoId()
  technicianId: string;

  @IsOptional()
  @IsMongoId()
  earningId?: string;

  @IsOptional()
  @IsMongoId()
  bookingId?: string;

  @IsString()
  @Matches(/\S/, { message: 'Give a reason' })
  @MaxLength(1000)
  reason: string;
}

export class DisputeEarningDto {
  @IsString()
  @Matches(/\S/, { message: 'Say what is wrong' })
  @MaxLength(1000)
  reason: string;
}
