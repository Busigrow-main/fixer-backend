import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TechnicianJobsService } from './technician-jobs.service';
import { JobCompletionService } from '../job-completion/job-completion.service';
import { JobSheetService } from '../job-sheet/job-sheet.service';
import { VisitsService } from '../../visits/visits.service';
import { TechnicianGuard } from '../common/technician.guard';
import { RequireActiveTechnician } from '../common/require-active.decorator';
import { CurrentTechnician } from '../common/decorators';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { JWT_AUTH } from '../../common/swagger';
import {
  ArrivalDto,
  JobStatusDto,
  OtpBodyDto,
  PaymentMethodDto,
  ReasonDto,
  SignatureUrlDto,
} from '../../common/body.dto';
import {
  JobCompletionBodyDto,
  ReturnInventoryPartDto,
} from '../dtos/technician-api.dto';

@ApiTags('Technician jobs')
@ApiBearerAuth(JWT_AUTH)
@Controller('v1/jobs')
@UseGuards(AuthGuard('jwt'), TechnicianGuard)
@RequireActiveTechnician()
export class TechnicianJobsController {
  constructor(
    private readonly jobsService: TechnicianJobsService,
    private readonly completionService: JobCompletionService,
    private readonly jobSheetService: JobSheetService,
    private readonly visitsService: VisitsService,
  ) {}

  @Get()
  @ApiQuery({ name: 'filter', required: false })
  list(@CurrentTechnician() technician: any, @Query('filter') filter?: string) {
    return this.jobsService.listJobs(technician._id.toString(), filter);
  }

  @Get('available')
  available(@CurrentTechnician() technician: any) {
    return this.jobsService.listAvailableJobs(technician._id.toString());
  }

  @Get('part-transactions')
  @ApiOperation({
    summary: 'List the authenticated technician’s inventory part transactions',
  })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 20 })
  listPartTransactions(
    @CurrentTechnician() technician: any,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.visitsService.listPartInventoryTransactions(
      technician._id.toString(),
      page,
      limit,
    );
  }

  @Get(':jobId/job-sheet')
  getJobSheet(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
  ) {
    return this.jobSheetService.getJobSheet(jobId, technician._id.toString());
  }

  @Put(':jobId/job-sheet')
  saveJobSheet(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Body() body: any,
  ) {
    return this.jobSheetService.saveJobSheet(
      jobId,
      technician._id.toString(),
      body,
    );
  }

  @Post(':jobId/visits')
  createVisit(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Body() body: any,
  ) {
    return this.jobSheetService.createOrUpdateVisit(
      jobId,
      technician._id.toString(),
      body,
    );
  }

  @Post(':jobId/visits/:visitId/parts')
  addPart(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Param('visitId') visitId: string,
    @Body() body: any,
  ) {
    return this.jobSheetService.addPart(
      jobId,
      technician._id.toString(),
      visitId,
      body,
    );
  }

  @Post(':jobId/visits/:visitId/parts/:usageId/returns')
  @ApiOperation({ summary: 'Return unused inventory-issued parts' })
  returnPart(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Param('visitId') visitId: string,
    @Param('usageId') usageId: string,
    @Body() body: ReturnInventoryPartDto,
  ) {
    return this.jobSheetService.returnPart(
      jobId,
      technician._id.toString(),
      visitId,
      usageId,
      body,
    );
  }

  @Delete(':jobId/visits/:visitId/parts/:usageId')
  removePart(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Param('visitId') visitId: string,
    @Param('usageId') usageId: string,
  ) {
    return this.jobSheetService.removePart(
      jobId,
      technician._id.toString(),
      visitId,
      usageId,
    );
  }

  @Get(':jobId')
  get(@CurrentTechnician() technician: any, @Param('jobId') jobId: string) {
    return this.jobsService.getJob(technician._id.toString(), jobId);
  }

  @Post(':jobId/claim')
  claim(@CurrentTechnician() technician: any, @Param('jobId') jobId: string) {
    return this.jobsService.claimJob(technician._id.toString(), jobId);
  }

  @Post(':jobId/accept')
  accept(@CurrentTechnician() technician: any, @Param('jobId') jobId: string) {
    return this.jobsService.acceptJob(technician._id.toString(), jobId);
  }

  @Post(':jobId/reject')
  @ApiOperation({ summary: 'Reject an assigned job' })
  reject(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Body() body: ReasonDto,
  ) {
    return this.jobsService.rejectJob(
      technician._id.toString(),
      jobId,
      body.reason,
    );
  }

  @Post(':jobId/status')
  @ApiOperation({ summary: 'Update job status' })
  updateStatus(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Body() body: JobStatusDto,
  ) {
    return this.jobsService.updateStatus(
      technician._id.toString(),
      jobId,
      body.status,
      body.fixxerCode,
    );
  }

  @Post(':jobId/arrival')
  @ApiOperation({ summary: 'Mark technician arrival with GPS' })
  arrival(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Body() body: ArrivalDto,
  ) {
    return this.jobsService.markArrival(
      technician._id.toString(),
      jobId,
      body.lat,
      body.lng,
    );
  }

  @Post(':jobId/generate-otp')
  generateOtp(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
  ) {
    return this.completionService.generateOtp(jobId, technician._id.toString());
  }

  @Post(':jobId/verify-otp')
  verifyOtp(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Body() body: OtpBodyDto,
  ) {
    return this.completionService.verifyOtp(
      jobId,
      technician._id.toString(),
      body.otp,
    );
  }

  @Post(':jobId/customer-signature')
  signature(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Body() body: SignatureUrlDto,
  ) {
    return this.completionService.uploadSignature(
      jobId,
      technician._id.toString(),
      body.signatureUrl,
    );
  }

  @Post(':jobId/completion')
  completion(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Body() body: JobCompletionBodyDto,
  ) {
    return this.completionService.submitCompletion(
      jobId,
      technician._id.toString(),
      {
        labourCharge: body.labourCharge,
        partsCharge: body.partsCharge,
        remarks: body.remarks || '',
        images: body.images || [],
      },
    );
  }

  @Post(':jobId/payment')
  payment(
    @CurrentTechnician() technician: any,
    @Param('jobId') jobId: string,
    @Body() body: PaymentMethodDto,
  ) {
    return this.completionService.recordPayment(
      jobId,
      technician._id.toString(),
      body.method,
    );
  }

  @Post(':jobId/close')
  close(@CurrentTechnician() technician: any, @Param('jobId') jobId: string) {
    return this.completionService.closeJob(jobId, technician._id.toString());
  }
}
