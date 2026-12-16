import {
  Controller,
  Get,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { BranchScopeGuard } from '../auth/guards/branch-scope.guard';
import { ErpService } from './erp.service';

@Controller('erp')
@UseGuards(BranchScopeGuard)
export class ErpController {
  constructor(private readonly erpService: ErpService) {}

  @Get('worklist')
  async worklist(@Request() req: any) {
    const branchIds = req.branchScope?.branchIds;
    return this.erpService.getWorklist(branchIds);
  }

  @Get('case-timeline')
  async caseTimeline(@Request() req: any, @Query() query: any) {
    const branchIds = req.branchScope?.branchIds;
    return this.erpService.getCaseTimeline(query.bookingId, branchIds);
  }

  @Get('readiness')
  async readiness(@Request() req: any) {
    const branchIds = req.branchScope?.branchIds;
    return this.erpService.getReadiness(branchIds);
  }
}
