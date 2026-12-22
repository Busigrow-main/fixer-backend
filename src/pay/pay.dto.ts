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
} from 'class-validator';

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
