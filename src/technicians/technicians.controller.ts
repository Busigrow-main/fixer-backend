import {
  BadRequestException,
  Body,
  Controller,
  Delete,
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
import { TechniciansService } from './technicians.service';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RejectApplicationDto } from '../technician-platform/dtos/reject-application.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JWT_AUTH } from '../common/swagger';

@ApiTags('Admin technicians')
@ApiBearerAuth(JWT_AUTH)
@Controller('api/v1/admin/technicians')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('ADMIN')
export class TechniciansController {
  constructor(private readonly techniciansService: TechniciansService) {}

  @Post()
  create(@Body() createData: any) {
    // An admin adding a technician is the approval + verification step, so the
    // technician must pass every isActive/idVerified gate (technician app,
    // dispatch, open-job claims) — not just the admin assign dropdown.
    const now = new Date();
    // Admin-added technicians are Fixxer staff unless the admin explicitly picks PARTNER.
    const employmentType =
      createData?.employmentType === 'PARTNER' ? 'PARTNER' : 'FIXXER_STAFF';
    return this.techniciansService.create({
      ...createData,
      employmentType,
      onboardingStatus: 'COMPLETED',
      onboardingCompletedAt: now,
      verificationStatus: 'VERIFIED',
      idVerified: true,
      isActive: true,
      approvedAt: now,
    });
  }

  @Get('applications')
  findApplications(@Query('status') status?: string) {
    return this.techniciansService.findApplications(status);
  }

  @Get('verifications')
  listVerifications(@Query('status') status?: string) {
    return this.techniciansService.listVerifications(status);
  }

  @Post('verifications/:documentId/approve')
  approveVerificationDocument(
    @Param('documentId') documentId: string,
    @Request() req: any,
  ) {
    return this.techniciansService.approveVerificationDocument(
      documentId,
      req.user?.userId,
    );
  }

  @Post('verifications/:documentId/reject')
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  rejectVerificationDocument(
    @Param('documentId') documentId: string,
    @Body() dto: RejectApplicationDto,
    @Request() req: any,
  ) {
    return this.techniciansService.rejectVerificationDocument(
      documentId,
      dto.reason,
      req.user?.userId,
    );
  }

  @Get()
  findAll() {
    return this.techniciansService.findAll();
  }

  @Get('available')
  @ApiOperation({ summary: 'List active AVAILABLE technicians (assign pool)' })
  findAvailable() {
    return this.techniciansService.findAvailable();
  }

  @Get(':id/details')
  getDetails(@Param('id') id: string) {
    return this.techniciansService.getTechnicianWithJobs(id);
  }

  @Get(':id/verification')
  getVerification(@Param('id') id: string) {
    return this.techniciansService.getVerification(id);
  }

  @Post(':id/verification/request')
  requestVerification(@Param('id') id: string) {
    return this.techniciansService.requestVerification(id);
  }

  @Post(':id/activate')
  activate(@Param('id') id: string) {
    return this.techniciansService.activate(id);
  }

  @Post(':id/deactivate')
  deactivate(@Param('id') id: string) {
    return this.techniciansService.deactivate(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.techniciansService.findOne(id);
  }

  @Put(':id/approve')
  approveApplication(@Param('id') id: string) {
    return this.techniciansService.approveApplication(id);
  }

  @Put(':id/reject')
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  rejectApplication(
    @Param('id') id: string,
    @Body() dto: RejectApplicationDto,
  ) {
    return this.techniciansService.rejectApplication(id, dto.reason);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateData: any) {
    if (updateData?.isActive === false) {
      await this.techniciansService.assertCanDeactivate(id);
    }
    // Admin "off duty" toggle. ON_JOB is engine-owned (set by live jobs), never by hand.
    if (
      updateData?.availabilityStatus !== undefined &&
      !['AVAILABLE', 'UNAVAILABLE'].includes(updateData.availabilityStatus)
    ) {
      throw new BadRequestException(
        'availabilityStatus must be AVAILABLE or UNAVAILABLE',
      );
    }
    if (updateData?.employmentType !== undefined) {
      await this.techniciansService.assertCanChangeEmploymentType(
        id,
        updateData.employmentType,
      );
    }
    return this.techniciansService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.techniciansService.remove(id);
  }
}
