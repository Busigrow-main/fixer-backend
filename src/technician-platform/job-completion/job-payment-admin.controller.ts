import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Request,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiProperty, ApiTags } from '@nestjs/swagger';
import { IsIn, IsNumber, IsPositive } from 'class-validator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { JWT_AUTH } from '../../common/swagger';
import { MoneyService } from '../../money/money.service';
import { JobCompletionService } from './job-completion.service';

export class CashReceiptDto {
  @ApiProperty({ enum: ['CASH'] })
  @IsIn(['CASH'])
  method: 'CASH';

  /** Rupees, as on the invoice. Must equal the invoice total. */
  @ApiProperty({ example: 367 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  amount: number;
}

/**
 * The admin panel stands in for the technician app for Fixxer staff: recording
 * cash here runs the same one-transaction payment as the app (receipt, payment
 * status and technician earnings together).
 */
@ApiTags('Admin receipts')
@ApiBearerAuth(JWT_AUTH)
@Controller('api/v1/admin/bookings')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('ADMIN')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class JobPaymentAdminController {
  constructor(
    private readonly completionService: JobCompletionService,
    private readonly money: MoneyService,
  ) {}

  @Post(':id/receipts')
  recordCash(
    @Param('id') id: string,
    @Body() body: CashReceiptDto,
    @Request() req: { user?: { userId?: string } },
  ) {
    return this.completionService.recordAdminCashPayment(
      id,
      body.amount,
      String(req.user?.userId || ''),
    );
  }

  @Get(':id/receipts')
  list(@Param('id') id: string) {
    return this.money.listForBooking(id);
  }
}
