import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsIn,
  IsInt,
  IsISO8601,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  NotEquals,
  ValidateIf,
  ValidateNested,
} from 'class-validator';

const PUNCH_TYPES = ['IN', 'OUT', 'BREAK_START', 'BREAK_END'] as const;

class ReasonedDto {
  @ApiProperty()
  @IsString()
  @Matches(/\S/, { message: 'Give a reason' })
  @MaxLength(500)
  reason: string;
}

export class AdminPunchDto extends ReasonedDto {
  @ApiProperty({ description: 'Same id on a retry, so the punch counts once.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  eventId: string;

  @ApiProperty()
  @IsMongoId()
  technicianId: string;

  @ApiProperty({ enum: PUNCH_TYPES })
  @IsIn(PUNCH_TYPES)
  type: (typeof PUNCH_TYPES)[number];

  @ApiProperty({ example: '2026-12-22T09:00:00+05:30' })
  @IsISO8601({ strict: true })
  capturedAt: string;
}

export class WindowDto {
  @ApiProperty({ example: '2026-12-23T13:00:00+05:30' })
  @IsISO8601({ strict: true })
  start: string;

  @ApiProperty({ example: '2026-12-23T14:00:00+05:30' })
  @IsISO8601({ strict: true })
  end: string;
}

export class PublishShiftDto {
  @ApiProperty()
  @IsMongoId()
  technicianId: string;

  @ApiProperty({ example: '2026-12-23' })
  @IsString()
  localDate: string;

  @ApiProperty({ enum: ['WORK', 'LEAVE'] })
  @IsIn(['WORK', 'LEAVE'])
  kind: 'WORK' | 'LEAVE';

  @ApiProperty({ required: false, description: 'WORK only' })
  @ValidateIf((o: PublishShiftDto) => o.kind === 'WORK')
  @IsISO8601({ strict: true })
  start?: string;

  @ApiProperty({ required: false, description: 'WORK only' })
  @ValidateIf((o: PublishShiftDto) => o.kind === 'WORK')
  @IsISO8601({ strict: true })
  end?: string;

  @ApiProperty({ required: false, type: [WindowDto] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(6)
  @ValidateNested({ each: true })
  @Type(() => WindowDto)
  breaks?: WindowDto[];
}

export class DeclareAvailabilityDto {
  @ApiProperty({ example: '2026-12-23' })
  @IsString()
  localDate: string;

  @ApiProperty({ type: [WindowDto], description: 'Empty = not available' })
  @IsArray()
  @ArrayMaxSize(12)
  @ValidateNested({ each: true })
  @Type(() => WindowDto)
  windows: WindowDto[];
}

export class RejectPunchDto extends ReasonedDto {}

export class CorrectTimesheetDto extends ReasonedDto {
  @ApiProperty({ example: -15 })
  @IsInt()
  @NotEquals(0)
  @Min(-1440)
  @Max(1440)
  deltaMinutes: number;
}
