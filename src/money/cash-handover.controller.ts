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
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { BranchScopeGuard } from '../auth/guards/branch-scope.guard';
import type { BranchScopedRequest } from '../auth/guards/branch-scope.guard';
import { JWT_AUTH } from '../common/swagger';
import { CashHandoverService } from './cash-handover.service';
import type { CashHandoverStatus } from './schemas/cash-handover.schema';

type AuthenticatedBranchRequest = BranchScopedRequest & {
  user?: { userId?: string; sub?: string; _id?: string };
};

function actorIdOf(req: AuthenticatedBranchRequest): string {
  return String(req.user?.userId || req.user?.sub || req.user?._id || '');
}

@ApiTags('Cash Handovers')
@ApiBearerAuth(JWT_AUTH)
@UseGuards(AuthGuard('jwt'), RolesGuard, BranchScopeGuard)
@Roles('ADMIN', 'BRANCH_OWNER', 'STORES')
@Controller('api/v1/admin/cash-handovers')
export class CashHandoverController {
  constructor(private readonly cashHandoverService: CashHandoverService) {}

  @Get()
  list(
    @Request() req: AuthenticatedBranchRequest,
    @Query('date') localDate?: string,
    @Query('status') status?: CashHandoverStatus,
  ) {
    return this.cashHandoverService.list({
      localDate,
      status,
      branchIds: req.branchScope?.branchIds,
    });
  }

  @Post()
  open(
    @Request() req: AuthenticatedBranchRequest,
    @Body() body: { technicianId: string; localDate?: string },
  ) {
    return this.cashHandoverService.open({
      technicianId: body.technicianId,
      localDate: body.localDate,
      branchIds: req.branchScope?.branchIds,
    });
  }

  @Put(':id/count')
  count(
    @Request() req: AuthenticatedBranchRequest,
    @Param('id') id: string,
    @Body() body: { counted: number; note?: string },
  ) {
    return this.cashHandoverService.count(
      id,
      body,
      actorIdOf(req),
      req.branchScope?.branchIds,
    );
  }

  @Put(':id/accept')
  accept(@Request() req: AuthenticatedBranchRequest, @Param('id') id: string) {
    return this.cashHandoverService.accept(
      id,
      actorIdOf(req),
      req.branchScope?.branchIds,
    );
  }
}
