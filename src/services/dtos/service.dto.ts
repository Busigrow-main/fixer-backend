import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ServiceSubCategoryDto {
  @ApiPropertyOptional()
  _id?: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ example: '499' })
  price: string;

  @ApiPropertyOptional({ description: 'Price in paise' })
  priceNumeric?: number;

  @ApiPropertyOptional({
    description: 'Verified GST rate for this service price',
  })
  gstRatePercent?: number;

  @ApiPropertyOptional({ description: 'Verified SAC classification' })
  sacCode?: string;
}

export class CreateServiceDto {
  @ApiProperty({ example: 'ac-repair' })
  slug: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  title: string;

  @ApiProperty({ example: '₹249' })
  startingPrice: string;

  @ApiPropertyOptional({ description: 'Starting price in paise' })
  startingPriceNumeric?: number;

  @ApiPropertyOptional({
    description: 'Verified GST rate for this service price',
  })
  gstRatePercent?: number;

  @ApiPropertyOptional({ description: 'Verified SAC classification' })
  sacCode?: string;

  @ApiProperty()
  icon: string;

  @ApiProperty()
  image: string;

  @ApiProperty()
  description: string;

  @ApiPropertyOptional({ type: [String] })
  features?: string[];

  @ApiPropertyOptional({ type: [ServiceSubCategoryDto] })
  subCategories?: ServiceSubCategoryDto[];
}
