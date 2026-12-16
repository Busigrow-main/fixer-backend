import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';
import { BranchScopeGuard } from '../auth/guards/branch-scope.guard';
import { ErpService } from './erp.service';

@Controller('erp')
@UseGuards(BranchScopeGuard)
export class ErpController {
  constructor(private readonly erpService: ErpService) {}

  @Get('worklist')
  worklist() {
    return this.erpService.getWorklist();
  }

  @Get('case-timeline')
  caseTimeline() {
    return this.erpService.getCaseTimeline();
  }

  @Get('readiness')
  readiness() {
    return this.erpService.getReadiness();
  }
}
