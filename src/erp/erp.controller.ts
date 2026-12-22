import { Controller, Get, Query, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { STAFF_ROLES } from '../auth/staff-roles';
import { RolesGuard } from '../auth/guards/roles.guard';
import { BranchScopeGuard } from '../auth/guards/branch-scope.guard';
import type { BranchScopedRequest } from '../auth/guards/branch-scope.guard';
import { JWT_AUTH } from '../common/swagger';
import { CaseDeskService } from './case-desk.service';
import { ErpService } from './erp.service';

@ApiTags('ERP')
@ApiBearerAuth(JWT_AUTH)
@UseGuards(AuthGuard('jwt'), RolesGuard, BranchScopeGuard)
@Roles('ADMIN', ...STAFF_ROLES)
@Controller('api/v1/erp')
export class ErpController {
  constructor(
    private readonly erpService: ErpService,
    private readonly desk: CaseDeskService,
  ) {}

  private caller(req: BranchScopedRequest) {
    return { ...req.user, branchIds: req.branchScope?.branchIds };
  }

  /** What each team must act on now, most urgent first. */
  @Get('todo')
  todo(@Request() req: BranchScopedRequest) {
    return this.desk.todo(this.caller(req));
  }

  @Get('search')
  search(@Request() req: BranchScopedRequest, @Query('q') q: string) {
    return this.desk.search(q, req.branchScope?.branchIds);
  }

  @Get('worklist')
  worklist(
    @Request() req: BranchScopedRequest,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.erpService.getWorklist(req.branchScope?.branchIds, page, limit);
  }

  @Get('case-timeline')
  async caseTimeline(
    @Request() req: BranchScopedRequest,
    @Query('bookingId') bookingId: string,
  ) {
    const result = await this.erpService.getCaseTimeline(
      bookingId,
      req.branchScope?.branchIds,
    );
    const events = await this.desk.events(result.booking, this.caller(req));
    return { ...result, events };
  }

  @Get('readiness')
  readiness(
    @Request() req: BranchScopedRequest,
    @Query('bookingId') bookingId?: string,
  ) {
    return this.erpService.getReadiness(req.branchScope?.branchIds, bookingId);
  }

  @Get('change-preview')
  changePreview(
    @Request() req: BranchScopedRequest,
    @Query('bookingId') bookingId: string,
    @Query('newStart') newStart: string,
    @Query('newEnd') newEnd: string,
  ) {
    return this.erpService.getChangePreview(
      bookingId,
      newStart,
      newEnd,
      req.branchScope?.branchIds,
    );
  }

  @Get('close')
  close(@Request() req: BranchScopedRequest, @Query('date') date?: string) {
    return this.erpService.getDailyClose(date, req.branchScope?.branchIds);
  }
}
