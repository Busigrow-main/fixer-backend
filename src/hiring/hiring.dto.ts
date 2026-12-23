import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayNotEmpty,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { DOCUMENTS, REJECT_REASONS, STAGES } from './application.schema';
import type { FormSettings } from './hiring.form';

const Trim = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string'
      ? value.trim()
      : Array.isArray(value)
        ? value.map((v: unknown) => (typeof v === 'string' ? v.trim() : v))
        : value,
  );
const lower = (value: unknown) => String(value).toLowerCase();

export class ListApplicationsDto {
  @IsOptional()
  @IsIn([...STAGES, 'REJECTED'])
  stage?: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  q?: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  appliance?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;
}

export class MoveDto {
  /** The stage the admin saw as next. Stops a double click moving twice. */
  @IsIn(STAGES)
  to: (typeof STAGES)[number];
}

export class ChecksDto {
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  skillScore?: number;

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsIn(DOCUMENTS, { each: true })
  documents?: string[];
}

export class NoteDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  text: string;
}

export class RejectDto {
  @IsIn(REJECT_REASONS)
  reason: string;
}

export class SettingsDto {
  @IsBoolean()
  open: boolean;

  /** Names and levels are checked in the service. */
  @IsObject()
  questions: FormSettings['questions'];

  @Trim()
  @IsArray()
  @ArrayNotEmpty({ message: 'Keep at least one appliance' })
  @ArrayMaxSize(40)
  @ArrayUnique(lower)
  @Matches(/^[^<>]{1,40}$/, { each: true })
  appliances: string[];

  @Trim()
  @IsArray()
  @ArrayMaxSize(60)
  @ArrayUnique(lower)
  @Matches(/^[^<>]{1,40}$/, { each: true })
  brands: string[];
}
