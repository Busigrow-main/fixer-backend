import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsIn,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { BANK_MATCH_KINDS } from './schemas/bank-line.schema';
import type { BankMatchKind } from './schemas/bank-line.schema';

export const PAYMENT_METHODS = ['CASH', 'UPI', 'CARD'] as const;

/** Amounts in requests are rupees, as on the invoice; they are stored in paise. */
export class PaymentDto {
  @ApiProperty({ enum: PAYMENT_METHODS })
  @IsIn(PAYMENT_METHODS)
  method: (typeof PAYMENT_METHODS)[number];

  @ApiProperty({ example: 367 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  amount: number;

  @ApiPropertyOptional({ description: 'UPI or card reference' })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  reference?: string;
}

export class RefundDto extends PaymentDto {
  @ApiProperty()
  @IsString()
  @Matches(/\S/, { message: 'Give a reason for the refund' })
  @MaxLength(500)
  reason: string;

  @ApiProperty({ description: 'Same key on a retry, so it refunds once.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  idempotencyKey: string;
}

export class OpenHandoverDto {
  @ApiProperty()
  @IsMongoId()
  technicianId: string;
}

export class CountHandoverDto {
  @ApiProperty({ example: 1500 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(10_000_000)
  counted: number;
}

export class AcceptHandoverDto {
  @ApiPropertyOptional({ description: 'Required when the count is off.' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}

export class ImportBankLinesDto {
  @ApiProperty({ example: 'HDFC current' })
  @IsString()
  @Matches(/\S/)
  @MaxLength(100)
  account: string;

  @ApiProperty({ description: 'CSV text: date, amount, narration, ref' })
  @IsString()
  @IsNotEmpty()
  csv: string;
}

export class MatchBankLineDto {
  @ApiProperty({ enum: BANK_MATCH_KINDS })
  @IsIn(BANK_MATCH_KINDS)
  kind: BankMatchKind;

  @ApiProperty()
  @IsMongoId()
  id: string;
}

export class IgnoreBankLineDto {
  @ApiProperty()
  @IsString()
  @Matches(/\S/, { message: 'Give a reason' })
  @MaxLength(500)
  reason: string;
}
