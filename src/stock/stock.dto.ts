import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsIn,
  IsInt,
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
  ValidateIf,
  ValidateNested,
} from 'class-validator';

/** All money in these bodies is rupees; it is stored in paise. */
const MAX_RUPEES = 10_000_000;

export class SupplierDto {
  @IsString()
  @Matches(/\S/)
  @MaxLength(200)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @IsOptional()
  @Matches(/^[0-9A-Z]{15}$/, { message: 'GSTIN has 15 capital letters/digits' })
  gstin?: string;
}

export class PurchaseLineDto {
  @IsMongoId()
  sparePartId: string;

  @IsInt()
  @Min(1)
  @Max(100000)
  quantity: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_RUPEES)
  unitCost: number;
}

export class CreatePurchaseOrderDto {
  @IsMongoId()
  supplierId: string;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(100)
  @ValidateNested({ each: true })
  @Type(() => PurchaseLineDto)
  lines: PurchaseLineDto[];

  @IsOptional()
  @IsISO8601({ strict: true })
  expectedAt?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  note?: string;
}

export class ReceiveLineDto {
  @IsMongoId()
  sparePartId: string;

  @IsInt()
  @Min(1)
  quantity: number;
}

export class ReceiveGoodsDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  key: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_RUPEES)
  freight: number;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(100)
  @ValidateNested({ each: true })
  @Type(() => ReceiveLineDto)
  lines: ReceiveLineDto[];
}

export class CountDto {
  @IsMongoId()
  sparePartId: string;

  /** Good units on the shelf, reserved ones included. */
  @IsInt()
  @Min(0)
  @Max(1_000_000)
  counted: number;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;

  /** Opening stock: what one unit cost. Only for a part with no known cost yet. */
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(MAX_RUPEES)
  unitCost?: number;
}

export class ApproveDto {
  @IsIn(['APPROVE', 'REJECT'])
  decision: 'APPROVE' | 'REJECT';
}

class MoveDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  key: string;

  @IsMongoId()
  sparePartId: string;

  @IsInt()
  @Min(1)
  @Max(100000)
  quantity: number;

  @IsString()
  @Matches(/\S/, { message: 'Give a reason' })
  @MaxLength(500)
  reason: string;
}

export class ClearQuarantineDto extends MoveDto {
  @IsIn(['SCRAP', 'SUPPLIER_RETURN', 'RESTOCK'])
  action: 'SCRAP' | 'SUPPLIER_RETURN' | 'RESTOCK';

  @ValidateIf((o: ClearQuarantineDto) => o.action === 'SUPPLIER_RETURN')
  @IsMongoId()
  supplierId?: string;

  @ValidateIf((o: ClearQuarantineDto) => o.action === 'SUPPLIER_RETURN')
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_RUPEES)
  expectedCredit?: number;
}

export class ConsumableDto extends MoveDto {
  @IsMongoId()
  bookingId: string;
}

export class SettleCreditDto {
  @IsIn(['CREDITED', 'REPLACED', 'REJECTED'])
  outcome: 'CREDITED' | 'REPLACED' | 'REJECTED';

  @ValidateIf((o: SettleCreditDto) => o.outcome === 'CREDITED')
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(MAX_RUPEES)
  received?: number;

  @IsString()
  @Matches(/\S/, { message: 'Give the credit note number or a reason' })
  @MaxLength(500)
  note: string;
}

export class JobExpenseDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  key: string;

  @IsMongoId()
  bookingId: string;

  @IsIn(['TRAVEL', 'REVISIT', 'OTHER'])
  kind: 'TRAVEL' | 'REVISIT' | 'OTHER';

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(100000)
  amount: number;

  @IsString()
  @Matches(/\S/, { message: 'Give a reason' })
  @MaxLength(500)
  reason: string;
}
