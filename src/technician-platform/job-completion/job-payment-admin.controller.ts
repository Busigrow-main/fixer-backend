import {
  Body,
  Controller,
  Param,
  Post,
  Request,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiPropertyOptional, ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { RecordScopeGuard } from '../../auth/guards/record-scope.guard';
import { JWT_AUTH } from '../../common/swagger';
import { PaymentDto } from '../../money/money.dto';
import { JobCompletionService } from './job-completion.service';

/** One payment, or several (`alsoPaid`) when the customer splits the bill. */
export class RecordPaymentDto extends PaymentDto {
  @ApiPropertyOptional({ type: [PaymentDto] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(4)
  @ValidateNested({ each: true })
  @Type(() => PaymentDto)
  alsoPaid?: PaymentDto[];
}

/**
 * The admin panel stands in for the technician app for Fixxer staff: recording
 * a payment here runs the same one-transaction payment as the app (receipt, payment
 * status and technician earnings together).
 */
@ApiTags('Admin receipts')
@ApiBearerAuth(JWT_AUTH)
@Controller('api/v1/admin/bookings')
@UseGuards(AuthGuard('jwt'), RolesGuard, RecordScopeGuard)
@Roles('ADMIN', 'FINANCE')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class JobPaymentAdminController {
  constructor(private readonly completionService: JobCompletionService) {}

  @Post(':id/receipts')
  recordPayment(
    @Param('id') id: string,
    @Body() body: RecordPaymentDto,
    @Request() req: { user?: { userId?: string } },
  ) {
    const { alsoPaid = [], ...first } = body;
    return this.completionService.recordAdminPayment(
      id,
      [first, ...alsoPaid],
      String(req.user?.userId || ''),
    );
  }
}
