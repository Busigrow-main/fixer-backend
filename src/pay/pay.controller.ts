import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  Request,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { RecordScopeGuard } from '../auth/guards/record-scope.guard';
import { JWT_AUTH } from '../common/swagger';
import {
  CreatePayRequestDto,
  CreateRateCardDto,
  DecideDto,
  PayMonthDto,
  PayTermsDto,
  ProposeAmountDto,
} from './pay.dto';
import { PayTermsService } from './pay-terms.service';
import { PayService } from './pay.service';

type AdminRequest = { user: { userId: string } };

@ApiTags('Pay')
@ApiBearerAuth(JWT_AUTH)
@UseGuards(AuthGuard('jwt'), RolesGuard, RecordScopeGuard)
@Roles('ADMIN', 'FINANCE')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
@Controller('api/v1/admin/pay')
export class PayController {
  constructor(
    private readonly pay: PayService,
    private readonly payTerms: PayTermsService,
  ) {}

  @Get('terms')
  terms() {
    return this.payTerms.list();
  }

  @Post('terms')
  createTerms(@Body() body: PayTermsDto, @Request() req: AdminRequest) {
    return this.payTerms.create(body, req.user.userId);
  }

  @Put('terms/:id/decide')
  @Roles('ADMIN')
  decideTerms(
    @Param('id') id: string,
    @Body() body: DecideDto,
    @Request() req: AdminRequest,
  ) {
    return this.payTerms.decide(
      id,
      body.decision === 'APPROVE',
      req.user.userId,
    );
  }

  /** Propose monthly and hourly pay for a finished month. */
  @Post('month')
  month(@Body() body: PayMonthDto, @Request() req: AdminRequest) {
    return this.payTerms.proposeMonth(body.month, req.user.userId);
  }

  @Get('rate-cards')
  cards() {
    return this.pay.listCards();
  }

  @Post('rate-cards')
  createCard(@Body() body: CreateRateCardDto, @Request() req: AdminRequest) {
    return this.pay.createCard(body, req.user.userId);
  }

  /** Changing what everyone is paid needs a full admin. */
  @Put('rate-cards/:id/decide')
  @Roles('ADMIN')
  decideCard(
    @Param('id') id: string,
    @Body() body: DecideDto,
    @Request() req: AdminRequest,
  ) {
    return this.pay.decideCard(
      id,
      body.decision === 'APPROVE',
      req.user.userId,
    );
  }

  @Get('requests')
  requests(
    @Query('status') status?: string,
    @Query('technicianId') technicianId?: string,
  ) {
    return this.pay.listRequests({ status, technicianId });
  }

  @Post('requests')
  createRequest(
    @Body() body: CreatePayRequestDto,
    @Request() req: AdminRequest,
  ) {
    return this.pay.createRequest(body, req.user.userId);
  }

  @Put('requests/:id/amount')
  propose(
    @Param('id') id: string,
    @Body() body: ProposeAmountDto,
    @Request() req: AdminRequest,
  ) {
    return this.pay.proposeAmount(id, body.amount, req.user.userId);
  }

  @Put('requests/:id/decide')
  decide(
    @Param('id') id: string,
    @Body() body: DecideDto,
    @Request() req: AdminRequest,
  ) {
    return this.pay.decideRequest(
      id,
      body.decision === 'APPROVE',
      body.note,
      req.user.userId,
    );
  }

  @Get('statement')
  statement(
    @Query('technicianId') technicianId: string,
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    return this.pay.statement(technicianId, from, to);
  }
}
