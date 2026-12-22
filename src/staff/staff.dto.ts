import {
  ArrayUnique,
  IsArray,
  IsIn,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { STAFF_ROLES, type StaffRole } from '../auth/staff-roles';

export class StaffAccessDto {
  /** Empty takes ERP access away. */
  @IsArray()
  @ArrayUnique()
  @IsIn(STAFF_ROLES, { each: true })
  staffRoles: StaffRole[];

  @IsArray()
  @ArrayUnique()
  @IsMongoId({ each: true })
  branchIds: string[];
}

export class SetPasswordDto {
  // bcrypt ignores everything past 72 bytes.
  @IsString()
  @MinLength(10)
  @MaxLength(72)
  password: string;
}

export class CreateStaffDto extends StaffAccessDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  fullName: string;

  @Matches(/^\d{10}$/, { message: 'Enter a 10-digit phone number' })
  phone: string;

  @IsString()
  @MinLength(10)
  @MaxLength(72)
  password: string;
}

export class CreateBranchDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @Matches(/^[A-Z]{2,6}$/, { message: 'Use 2 to 6 capital letters' })
  code: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  city?: string;
}
