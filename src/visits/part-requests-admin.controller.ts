import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import type { BranchScopedRequest } from '../auth/guards/branch-scope.guard';
import { RecordScopeGuard } from '../auth/guards/record-scope.guard';
import { JWT_AUTH } from '../common/swagger';
import {
  AdminCreatePartRequestDto,
  TechnicianPartRequestHandoverDto,
  TechnicianPartRequestOperationDto,
  TechnicianPartRequestReasonDto,
  TechnicianPartRequestReturnDto,
} from './dtos/technician-part-request.dto';
import { TechnicianPartRequestsService } from './technician-part-requests.service';

@ApiTags('Admin technician part requests')
@ApiBearerAuth(JWT_AUTH)
@Controller('api/v1/admin/part-requests')
@UseGuards(AuthGuard('jwt'), RolesGuard, RecordScopeGuard)
@Roles('ADMIN', 'STORES')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class AdminPartRequestsController {
  constructor(
    private readonly partRequestsService: TechnicianPartRequestsService,
  ) {}

  @Get()
  list(
    @Req() request: BranchScopedRequest,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.partRequestsService.listForAdmin(
      status,
      Number(page),
      Number(limit),
      request.branchScope?.branchIds,
    );
  }

  @Get('quarantine')
  @ApiOperation({
    summary: 'Quarantine bucket: parts with defective stock held out of sale',
  })
  quarantine(@Query('page') page = '1', @Query('limit') limit = '20') {
    return this.partRequestsService.listQuarantineBucket(
      Number(page),
      Number(limit),
    );
  }

  @Post(':requestId/approve')
  @ApiOperation({
    summary:
      'Approve a technician request and reserve saleable inventory atomically',
  })
  approve(@Param('requestId') requestId: string, @Req() request: any) {
    return this.partRequestsService.approve(requestId, request.user.userId);
  }

  @Post(':requestId/deny')
  @ApiOperation({
    summary: 'Deny a pending technician part request with a reason',
  })
  deny(
    @Param('requestId') requestId: string,
    @Body() body: TechnicianPartRequestReasonDto,
    @Req() request: any,
  ) {
    return this.partRequestsService.deny(
      requestId,
      request.user.userId,
      body.reason,
    );
  }

  @Post(':requestId/cancel')
  @ApiOperation({
    summary: 'Cancel an approved request and release unissued reserved stock',
  })
  cancel(
    @Param('requestId') requestId: string,
    @Body() body: TechnicianPartRequestReasonDto,
    @Req() request: any,
  ) {
    return this.partRequestsService.cancel(
      requestId,
      request.user.userId,
      body.reason,
    );
  }

  // Staff jobs: the admin panel stands in for the technician app.
  @Post()
  @ApiOperation({ summary: 'Request a part for the staff technician on a job' })
  create(
    @Body() body: AdminCreatePartRequestDto,
    @Req() request: { user: { userId: string } },
  ) {
    return this.partRequestsService.createForStaffJob(
      request.user.userId,
      body,
    );
  }

  @Post(':requestId/issue')
  @ApiOperation({ summary: 'Issue reserved stock to the staff technician' })
  issue(
    @Param('requestId') requestId: string,
    @Body() body: TechnicianPartRequestOperationDto,
    @Req() request: { user: { userId: string } },
  ) {
    return this.partRequestsService.runAdminOperation(
      request.user.userId,
      requestId,
      body,
      'ISSUE',
    );
  }

  @Put(':requestId/handover')
  @ApiOperation({
    summary:
      'Storekeeper confirms custody and issues reserved stock (records handover)',
  })
  handover(
    @Param('requestId') requestId: string,
    @Body() body: TechnicianPartRequestHandoverDto,
    @Req() request: { user: { userId: string } },
  ) {
    return this.partRequestsService.confirmHandover(
      request.user.userId,
      requestId,
      body,
    );
  }

  @Post(':requestId/consume')
  @ApiOperation({ summary: 'Record issued parts used on the staff job' })
  consume(
    @Param('requestId') requestId: string,
    @Body() body: TechnicianPartRequestOperationDto,
    @Req() request: { user: { userId: string } },
  ) {
    return this.partRequestsService.runAdminOperation(
      request.user.userId,
      requestId,
      body,
      'CONSUME',
    );
  }

  @Post(':requestId/returns')
  @ApiOperation({
    summary: 'Return issued parts: UNUSED to stock, DEFECTIVE to quarantine',
  })
  returnPart(
    @Param('requestId') requestId: string,
    @Body() body: TechnicianPartRequestReturnDto,
    @Req() request: { user: { userId: string } },
  ) {
    return this.partRequestsService.runAdminOperation(
      request.user.userId,
      requestId,
      body,
      'RETURN',
    );
  }
}
