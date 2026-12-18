import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BookingAddressDto {
  @ApiProperty({ example: '800001', description: '6-digit pincode' })
  zip: string;

  @ApiProperty({ example: '12 MG Road, Patna' })
  text: string;
}

export class BookingProductDetailsDto {
  @ApiPropertyOptional()
  brand?: string;

  @ApiPropertyOptional()
  modelNumber?: string;

  @ApiPropertyOptional()
  serialNumber?: string;
}

export class CreateBookingDto {
  @ApiProperty()
  serviceId: string;

  @ApiProperty()
  subCategoryId: string;

  @ApiProperty({ example: '9876543210' })
  contactPhone: string;

  @ApiProperty({ type: BookingAddressDto })
  addressData: BookingAddressDto;

  @ApiPropertyOptional({ example: 'Not cooling' })
  description?: string;

  @ApiPropertyOptional({ type: BookingProductDetailsDto })
  productDetails?: BookingProductDetailsDto;

  @ApiPropertyOptional()
  contactName?: string;

  @ApiPropertyOptional()
  contactEmail?: string;

  @ApiPropertyOptional({
    example: '2026-12-05',
    description: 'Preferred visit date (YYYY-MM-DD)',
  })
  preferredVisitDate?: string;

  @ApiPropertyOptional({ enum: ['MORNING', 'AFTERNOON', 'EVENING'] })
  preferredVisitSlot?: 'MORNING' | 'AFTERNOON' | 'EVENING';
}
