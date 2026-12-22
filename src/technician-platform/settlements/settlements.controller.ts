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
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { Roles } from '../../auth/decorators/roles.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { RecordScopeGuard } from '../../auth/guards/record-scope.guard';
import { JWT_AUTH } from '../../common/swagger';
import {
  RecordSettlementPaymentDto,
  PrepareSettlementsDto,
  RejectSettlementDto,
  ReconcileSettlementDto,
  MarkSettlementPayableDto,
  AddSettlementAdjustmentDto,
} from './settlements.dto';
import { SettlementsService } from './settlements.service';

@ApiTags('Admin settlements')
@ApiBearerAuth(JWT_AUTH)
@Controller('v1/admin/settlements')
@UseGuards(AuthGuard('jwt'), RolesGuard, RecordScopeGuard)
@Roles('ADMIN', 'FINANCE')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class SettlementsController {
  constructor(private readonly settlementsService: SettlementsService) {}

  @Post('prepare')
  prepare(
    @Body() body: PrepareSettlementsDto,
    @Request() request: { user: { userId: string } },
  ) {
    return this.settlementsService.prepareAll(
      body.cutoffAt ? new Date(body.cutoffAt) : undefined,
      body.settlementDate,
      request.user,
    );
  }

  @Roles('ADMIN', 'BRANCH_OWNER', 'FINANCE')
  @Get()
  list() {
    return this.settlementsService.list();
  }

  @Roles('ADMIN', 'BRANCH_OWNER', 'FINANCE')
  @Get(':id')
  get(@Param('id') id: string) {
    return this.settlementsService.getById(id);
  }

  @Post(':id/approve')
  approve(
    @Param('id') id: string,
    @Request() request: { user: { userId: string } },
  ) {
    return this.settlementsService.approve(id, request.user);
  }

  @Post(':id/payable')
  markPayable(
    @Param('id') id: string,
    @Body() body: MarkSettlementPayableDto,
    @Request() request: { user: { userId: string } },
  ) {
    return this.settlementsService.markPayable(id, body, request.user);
  }

  @Post(':id/adjustments')
  addAdjustment(
    @Param('id') id: string,
    @Body() body: AddSettlementAdjustmentDto,
    @Request() request: { user: { userId: string } },
  ) {
    return this.settlementsService.addAdjustment(id, body, request.user);
  }

  @Post(':id/reject')
  reject(
    @Param('id') id: string,
    @Body() body: RejectSettlementDto,
    @Request() request: { user: { userId: string } },
  ) {
    return this.settlementsService.reject(id, body.reason, request.user);
  }

  @Post(':id/payment')
  recordPayment(
    @Param('id') id: string,
    @Body() body: RecordSettlementPaymentDto,
    @Request() request: { user: { userId: string } },
  ) {
    return this.settlementsService.recordPayment(id, body, request.user);
  }

  @Post(':id/reconcile')
  reconcile(
    @Param('id') id: string,
    @Body() body: ReconcileSettlementDto,
    @Request() request: { user: { userId: string } },
  ) {
    return this.settlementsService.reconcile(id, body, request.user);
  }

  @Post(':id/cancel')
  cancel(
    @Param('id') id: string,
    @Body() body: RejectSettlementDto,
    @Request() request: { user: { userId: string } },
  ) {
    return this.settlementsService.cancel(id, body.reason, request.user);
  }
}
