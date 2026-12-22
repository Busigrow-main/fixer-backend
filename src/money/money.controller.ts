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
import { STAFF_ROLES } from '../auth/staff-roles';
import {
  branchFilter,
  type BranchScopedRequest,
} from '../auth/guards/branch-scope.guard';
import { RecordScopeGuard } from '../auth/guards/record-scope.guard';
import { JWT_AUTH } from '../common/swagger';
import {
  AcceptHandoverDto,
  CountHandoverDto,
  IgnoreBankLineDto,
  ImportBankLinesDto,
  MatchBankLineDto,
  OpenHandoverDto,
  RefundDto,
} from './money.dto';
import { MoneyService } from './money.service';

type AdminRequest = { user: { userId: string } };
const toPaise = (rupees: number) => Math.round(rupees * 100);

@ApiTags('Admin money')
@ApiBearerAuth(JWT_AUTH)
@Controller('api/v1/admin')
@UseGuards(AuthGuard('jwt'), RolesGuard, RecordScopeGuard)
@Roles('ADMIN', 'FINANCE')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class MoneyController {
  constructor(private readonly money: MoneyService) {}

  @Roles('ADMIN', ...STAFF_ROLES)
  @Get('bookings/:id/receipts')
  receipts(@Param('id') id: string) {
    return this.money.listForBooking(id);
  }

  @Post('bookings/:id/refunds')
  refund(
    @Param('id') id: string,
    @Body() body: RefundDto,
    @Request() req: AdminRequest,
  ) {
    const { amount, reason, ...rest } = body;
    return this.money.refund(
      id,
      { ...rest, reason: reason.trim(), amountPaise: toPaise(amount) },
      req.user.userId,
    );
  }

  @Roles('ADMIN', 'BRANCH_OWNER', 'FINANCE')
  @Get('cash-handovers')
  async handovers(@Request() req: BranchScopedRequest) {
    const scope = branchFilter(req.branchScope?.branchIds);
    const [cashInHand, handovers] = await Promise.all([
      this.money.cashInHand(scope),
      this.money.listHandovers(scope),
    ]);
    return { cashInHand, handovers };
  }

  @Post('cash-handovers')
  openHandover(@Body() body: OpenHandoverDto) {
    return this.money.openHandover(body.technicianId);
  }

  @Put('cash-handovers/:id/count')
  countHandover(
    @Param('id') id: string,
    @Body() body: CountHandoverDto,
    @Request() req: AdminRequest,
  ) {
    return this.money.countHandover(id, toPaise(body.counted), req.user.userId);
  }

  @Put('cash-handovers/:id/accept')
  acceptHandover(
    @Param('id') id: string,
    @Body() body: AcceptHandoverDto,
    @Request() req: AdminRequest,
  ) {
    return this.money.acceptHandover(id, body.note?.trim(), req.user.userId);
  }

  @Get('bank-lines')
  bankLines(@Query('status') status?: string) {
    return this.money.bankBoard(status);
  }

  @Post('bank-lines/import')
  importBankLines(@Body() body: ImportBankLinesDto) {
    return this.money.importBankLines(body.account.trim(), body.csv);
  }

  @Put('bank-lines/:id/match')
  matchBankLine(
    @Param('id') id: string,
    @Body() body: MatchBankLineDto,
    @Request() req: AdminRequest,
  ) {
    return this.money.matchBankLine(id, body.kind, body.id, req.user.userId);
  }

  @Put('bank-lines/:id/unmatch')
  unmatchBankLine(@Param('id') id: string) {
    return this.money.unmatchBankLine(id);
  }

  @Put('bank-lines/:id/ignore')
  ignoreBankLine(@Param('id') id: string, @Body() body: IgnoreBankLineDto) {
    return this.money.ignoreBankLine(id, body.reason.trim());
  }
}
