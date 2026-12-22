import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { DisputeEarningDto } from '../../pay/pay.dto';
import { PayService } from '../../pay/pay.service';
import { DeclareAvailabilityDto } from '../../people/people.dto';
import { PeopleService } from '../../people/people.service';
import { AuthGuard } from '@nestjs/passport';
import { EarningsService } from './earnings.service';
import { TechnicianGuard } from '../common/technician.guard';
import { RequireActiveTechnician } from '../common/require-active.decorator';
import { CurrentTechnician } from '../common/decorators';
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JWT_AUTH } from '../../common/swagger';

@ApiTags('Technician earnings')
@ApiBearerAuth(JWT_AUTH)
@Controller('v1/earnings')
@UseGuards(AuthGuard('jwt'), TechnicianGuard)
@RequireActiveTechnician()
export class EarningsController {
  constructor(
    private readonly earningsService: EarningsService,
    private readonly pay: PayService,
    private readonly people: PeopleService,
  ) {}

  @Get()
  @ApiQuery({
    name: 'period',
    required: false,
    enum: ['daily', 'weekly', 'monthly'],
  })
  summary(
    @CurrentTechnician() technician: any,
    @Query('period') period?: 'daily' | 'weekly' | 'monthly',
  ) {
    return this.earningsService.getSummary(technician._id.toString(), period);
  }

  @Get('history')
  history(@CurrentTechnician() technician: any) {
    return this.earningsService.getHistory(technician._id.toString());
  }

  /** The technician's own pay for a period, with what is still unpaid. */
  @Get('statement')
  statement(
    @CurrentTechnician() technician: { _id: unknown },
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    if (!from || !to) throw new BadRequestException('from and to are required');
    return this.pay.statement(String(technician._id), from, to);
  }

  /** When the partner is free. Told to the dispatcher; never a promise of work. */
  @Put('availability')
  availability(
    @CurrentTechnician() technician: { _id: unknown },
    @Body(new ValidationPipe({ whitelist: true, transform: true }))
    body: DeclareAvailabilityDto,
  ) {
    return this.people.declareAvailability(
      String(technician._id),
      body.localDate,
      body.windows,
    );
  }

  @Post(':id/dispute')
  dispute(
    @CurrentTechnician() technician: { _id: unknown },
    @Param('id') id: string,
    @Body(new ValidationPipe({ whitelist: true })) body: DisputeEarningDto,
  ) {
    return this.pay.dispute(String(technician._id), id, body.reason);
  }

  @Get(':id')
  getById(@CurrentTechnician() technician: any, @Param('id') id: string) {
    return this.earningsService.getById(technician._id.toString(), id);
  }
}
