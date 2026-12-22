import { ApiProperty } from '@nestjs/swagger';
import {
  IsIn,
  IsInt,
  IsISO8601,
  IsMongoId,
  IsNotEmpty,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  NotEquals,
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

export class CorrectTimesheetDto extends ReasonedDto {
  @ApiProperty({ example: -15 })
  @IsInt()
  @NotEquals(0)
  @Min(-1440)
  @Max(1440)
  deltaMinutes: number;
}
